import { MouseEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SONGS } from "./Records.data";
import { Sleeve } from "./Sleeve";
import "../../styles/records/RecordShelf.scss";

const PER_SHELF = 4;
const to = (id: string) => `/books/records?song=${id}`;

// The little player at the end of the shelf, always turning.
const Player = () => (
  <Link className="rs-player" to="/books/records" aria-label="Open my record player">
    <svg viewBox="0 0 120 100" aria-hidden="true">
      <g className="rs-notes" fill="#f5c469">
        <path d="M40 30v-14l10-3v13a4 3 0 1 1-2-2.6v-6l-6 2v11a4 3 0 1 1-2-2.4z" />
        <path d="M68 30v-15h2c0 4 6 4 5 10-1-3-3-4-5-4v10a4 3 0 1 1-2-1z" />
        <path d="M54 30v-14l10-3v13a4 3 0 1 1-2-2.6v-6l-6 2v11a4 3 0 1 1-2-2.4z" />
      </g>
      <path d="M8 62h104l-6-20H14z" fill="#c98a55" />
      <ellipse cx="52" cy="52" rx="33" ry="8.5" fill="#141114" />
      <ellipse cx="52" cy="52" rx="25" ry="6.2" fill="none" stroke="#3a333b" />
      <ellipse cx="52" cy="52" rx="11" ry="3" fill="#ef5f7d" />
      {/* a glint going round and round */}
      <ellipse className="rs-glint" cx="52" cy="52" rx="29" ry="7.3" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.6" pathLength="100" strokeDasharray="12 38" />
      <path d="M98 47 74 53" stroke="#e6e6e6" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="98" cy="47" r="4" fill="#d0d0d0" />
      <rect x="8" y="62" width="104" height="30" rx="4" fill="#a86f42" />
      <rect x="16" y="68" width="58" height="18" rx="3" fill="#54321a" />
      <path d="M21 73h48M21 77h48M21 81h48" stroke="#8a5730" strokeWidth="1.6" />
      <circle cx="88" cy="77" r="5" fill="#f5c469" />
      <circle cx="102" cy="77" r="3.5" fill="#fffaf0" />
      <path d="M18 92h10v7H18zM92 92h10v7H92z" fill="#3a2213" />
    </svg>
  </Link>
);

// The microphone beside it opens my voice memos.
const Microphone = () => (
  <Link className="rs-player" to="/books/singing" aria-label="Hear me sing">
    <svg viewBox="0 0 120 100" aria-hidden="true">
      <ellipse cx="60" cy="95" rx="27" ry="5" fill="#2b1d24" />
      <path d="M60 94V66" stroke="#4a3540" strokeWidth="5" />
      <path d="M38 36v6a22 22 0 0 0 44 0v-6" fill="none" stroke="#f5c469" strokeWidth="4" strokeLinecap="round" />
      <rect x="44" y="4" width="32" height="52" rx="16" fill="#d8d8e0" />
      <path d="M45 18h30M44 27h32M52 6v26M60 4v28M68 6v26" stroke="#8b8b98" strokeWidth="1.8" />
      <path d="M44 35h32v5a16 16 0 0 1-32 0z" fill="#c4410c" />
      <rect x="50" y="9" width="4" height="18" rx="2" fill="#fff" opacity="0.6" />
      <g fill="none" stroke="#ff8a6b" strokeWidth="3" strokeLinecap="round">
        <path d="M28 20q-6 9 0 18M92 20q6 9 0 18" />
        <path d="M18 14q-10 15 0 30M102 14q10 15 0 30" opacity="0.6" />
      </g>
    </svg>
  </Link>
);

// The records' own shelves in the bookcase. A tapped record slides out of its
// sleeve before its page opens.
const RecordShelf = () => {
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState("");
  useEffect(() => {
    if (!leaving) return;
    const id = setTimeout(() => navigate(to(leaving)), 700);
    return () => clearTimeout(id);
  }, [leaving, navigate]);

  const pick = (e: MouseEvent, id: string) => {
    // new tabs and reduced motion just follow the link
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    setLeaving(id);
  };

  // the record player always gets the spot after the last record, then the microphone
  const items = [
    ...SONGS.map((s, n) => (
      <Link
        key={s.id}
        to={to(s.id)}
        className={`rs-record${s.id === leaving ? " is-leaving" : ""}`}
        style={{ ["--turn" as string]: `${(n % PER_SHELF) * 2.5}s` }}
        aria-label={`Record: ${s.title}, ${s.artist}`}
        onClick={(e) => pick(e, s.id)}
      >
        <Sleeve song={s} />
      </Link>
    )),
    <Player key="player" />,
    <Microphone key="microphone" />,
  ];
  const shelves = Array.from({ length: Math.ceil(items.length / PER_SHELF) }, (_, i) =>
    items.slice(i * PER_SHELF, (i + 1) * PER_SHELF),
  );
  return (
    <>
      {shelves.map((shelf, i) => (
        <div className="bk-shelf rs-shelf" key={i}>
          {shelf}
        </div>
      ))}
    </>
  );
};

export default RecordShelf;
