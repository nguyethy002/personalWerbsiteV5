import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BOOKS, Book } from "./Books.data";
import CatWindow from "./CatWindow";
import Cover from "./Covers";
import Reader from "./Reader";
import { useTape } from "./useTape";
import RecordShelf from "../recordsComponents/RecordShelf";
import "../../styles/books/Books.scss";

const PER_SHELF = 3;

const Plant = () => (
  <svg className="bk-plant" viewBox="0 0 90 120" aria-hidden="true">
    <path
      d="M45 78C43 52 30 40 14 34M45 78C45 48 48 30 58 12M45 78C48 58 62 48 80 48"
      fill="none"
      stroke="#3f6b3a"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M14 34c-2-12 8-18 20-12 2 10-8 18-20 12ZM58 12c8-10 22-6 24 8-8 8-22 4-24-8ZM80 48c-6 10-20 8-24-2 8-8 20-8 24 2ZM40 58c-12 4-20-4-20-14 12-2 20 4 20 14ZM48 44c-10-2-14-12-8-20 10 2 14 12 8 20Z"
      fill="#5f9654"
    />
    <path d="M24 78H66L61 118H29Z" fill="#c96f45" />
    <path d="M21 74H69V84H21Z" fill="#dc8558" />
  </svg>
);

// While a recording plays, the part I'm probably reading (by how far along it is) is lit up.
// Parts: 0 title, 1 author, 2 my note, 3 the quote.
const partAt = (book: Book, progress: number) => {
  const sizes = [book.title, book.author, book.note, book.quote.join(" ")].map((t) => t.length + 12);
  const total = sizes.reduce((a, b) => a + b, 0);
  let at = progress * total;
  for (let i = 0; i < sizes.length; i++) { if (at < sizes[i]) return i; at -= sizes[i]; }
  return sizes.length;
};

const Reel = ({ fill }: { fill: number }) => (
  <svg className="bk-reel" viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r={8 + fill * 10} fill="#3b2a22" />
    <circle cx="20" cy="20" r="8" fill="#f7efe0" />
    <path d="M20 13v4M20 23v4M13 20h4M23 20h4" stroke="#7a5a48" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

// The book you picked, lying open. Books with a recording of me reading
// become an audiobook: a cassette slides in above the pages.
const OpenBook = ({ book, tape }: { book: Book; tape: ReturnType<typeof useTape> }) => {
  const { state, progress, rate, setRate, play, toggle, stop, level } = tape;
  const playing = state === "playing";
  const live = state === "playing" || state === "paused";
  const part = live ? partAt(book, progress) : -1;
  const lit = (i: number) => (part === i ? " is-reading" : "");
  const speeds = [0.8, 1, 1.25];
  const src = book.audio;

  return (
    <article className="bk-open" id="bk-open" key={book.id} aria-live="polite">
      {src && (
        <div className={`bk-deck${playing ? " is-playing" : ""}`}>
          <Reader state={state} color={book.color} level={level} />
          <div className="bk-player">
            <div className="bk-tape" style={{ ["--tape" as string]: book.color }}>
              <div className="bk-tape-label">
                <span lang={book.lang}>{book.title}</span>
                <small>read by Tea</small>
              </div>
              <div className="bk-tape-window">
                <Reel fill={1 - progress} />
                <span className="bk-tape-band" />
                <Reel fill={progress} />
              </div>
            </div>
            <div className="bk-controls">
              <button
                type="button"
                className="bk-play"
                onClick={() => (live ? toggle() : play(src))}
                aria-label={playing ? "Pause" : "Play"}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 2l10 6-10 6z" />}
                </svg>
              </button>
              <button type="button" onClick={stop} aria-label="Stop" disabled={state === "idle"}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 3h10v10H3z" />
                </svg>
              </button>
              <button
                type="button"
                className="bk-speed"
                onClick={() => setRate(speeds[(speeds.indexOf(rate) + 1) % speeds.length])}
                aria-label={`Speed ${rate} times`}
              >
                {rate}×
              </button>
              <div className="bk-progress" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="Listened">
                <span style={{ width: `${progress * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="bk-pages">
        <div className="bk-page">
          <h2 lang={book.lang} className={lit(0)}>{book.title}</h2>
          <p className={`bk-author${lit(1)}`}>{book.author}</p>
          <p className={lit(2)}>{book.note}</p>
          {book.link && <Link to={book.link.to}>{book.link.label}</Link>}
        </div>
        <div className="bk-page">
          <blockquote lang={book.quoteLang} className={lit(3)}>
            {book.quote.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </blockquote>
        </div>
      </div>
    </article>
  );
};

const Books = () => {
  const [openId, setOpenId] = useState(BOOKS[0].id);
  const open = BOOKS.find((b) => b.id === openId) ?? BOOKS[0];
  const tape = useTape();
  const [flying, setFlying] = useState("");
  useEffect(() => {
    if (!flying) return;
    const id = setTimeout(() => setFlying(""), 900);
    return () => clearTimeout(id);
  }, [flying]);
  const listen = (book: Book) => {
    setOpenId(book.id);
    setFlying(book.id);
    if (book.audio) {
      tape.play(book.audio);
      // bring the cassette into view on small screens
      setTimeout(() => document.getElementById("bk-open")?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 350);
    } else tape.stop();
  };

  const shelves = Array.from(
    { length: Math.ceil(BOOKS.length / PER_SHELF) },
    (_, i) => BOOKS.slice(i * PER_SHELF, (i + 1) * PER_SHELF),
  );

  return (
    <div className="bk-container">
      <div className="bk-wall" aria-hidden="true" />
      <header className="bk-head">
        <h1>Tea's Bookshelf</h1>
        <p>The books that stayed with me. Tap one to open it, and listen to me read it.</p>
      </header>

      <div className="bk-case">
        <CatWindow />
        {shelves.map((books, i) => (
          <div className="bk-shelf" key={i}>
            {books.map((book) => (
              <button
                key={book.id}
                type="button"
                className={`bk-book${book.id === open.id ? " is-open" : ""}${book.id === flying ? " is-flying" : ""}${book.id === open.id && tape.state === "playing" ? " is-playing" : ""}`}
                aria-pressed={book.id === open.id}
                aria-controls="bk-open"
                aria-label={`${book.title}, ${book.author}${book.audio ? ". Listen" : ""}`}
                onClick={() => listen(book)}
              >
                <Cover book={book} />
              </button>
            ))}
            {books.length < PER_SHELF && <Plant />}
          </div>
        ))}
        <RecordShelf />
        <div className="bk-shelf bk-desk">
          <OpenBook key={open.id} book={open} tape={tape} />
        </div>
      </div>
      <p className="bk-secret">
        <Link to="/books/notebook">📓 A black notebook fell onto the shelf... open it?</Link>
        <Link to="/books/records">🎶 A record player behind the books... play it?</Link>
      </p>
    </div>
  );
};

export default Books;
