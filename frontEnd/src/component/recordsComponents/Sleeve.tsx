import { Song } from "./Records.data";
import { ART } from "./Art";
import "../../styles/records/Records.scss";

// A record made of grooves, with the song's label in the middle.
export const Vinyl = ({ song }: { song: Song }) => {
  const Label = ART[song.id]?.label;
  return (
  <svg className="rc-vinyl" viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <radialGradient id={`rc-shine-${song.id}`} cx="0.3" cy="0.25" r="0.9">
        <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
        <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="100" cy="100" r="98" fill="#141114" />
    {Array.from({ length: 14 }, (_, i) => (
      <circle key={i} cx="100" cy="100" r={42 + i * 4} fill="none" stroke="#2a252b" strokeWidth="1" />
    ))}
    <path d="M100 2a98 98 0 0 1 69 29L100 100Z" fill="#fff" opacity="0.05" />
    <path d="M100 198a98 98 0 0 1-69-29L100 100Z" fill="#fff" opacity="0.05" />
    <clipPath id={`rc-label-${song.id}`}>
      <circle cx="100" cy="100" r="36" />
    </clipPath>
    {Label ? (
      <g clipPath={`url(#rc-label-${song.id})`}>
        <Label />
      </g>
    ) : (
      <>
        <circle cx="100" cy="100" r="36" fill={song.accent} />
        <path d="M78 92h44M82 104h36" stroke="#000" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
      </>
    )}
    <circle cx="100" cy="100" r="36" fill="none" stroke="#000" strokeOpacity="0.15" strokeWidth="3" />
    <circle cx="100" cy="100" r="4" fill="#141114" />
    <circle cx="100" cy="100" r="98" fill={`url(#rc-shine-${song.id})`} />
  </svg>
  );
};

// A record sleeve on the shelf: the record peeks out of the top.
export const Sleeve = ({ song }: { song: Song }) => {
  const Art = ART[song.id]?.sleeve;
  return (
  <span className="rc-sleeve" style={{ ["--sleeve" as string]: song.color }}>
    <Vinyl song={song} />
    <span className={`rc-cover${Art ? " has-art" : ""}`}>
      {Art && <Art />}
      <span className="rc-cover-title" lang={song.lang}>{song.title}</span>
      <span className="rc-cover-artist">{song.artist}</span>
    </span>
  </span>
  );
};
