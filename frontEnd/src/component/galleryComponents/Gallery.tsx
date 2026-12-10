import { useCallback, useEffect, useState } from "react";
import { EXHIBITION, LABELS, ArtLabel } from "./Gallery.data";
import RobotVision from "./RobotVision";
import RobotMode from "./RobotMode";
import AdventureSwitch from "./AdventureSwitch";
import "../../styles/gallery/Gallery.sass";

type Artwork = ArtLabel & { file: string; src: string; video?: string };

// Pick up every image in src/assets/gallery at build time.
const files = import.meta.glob("../../assets/gallery/*.{png,jpg,jpeg,webp,gif,avif,PNG,JPG,JPEG}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

// A video with the same name as an image plays in its place
const videos = import.meta.glob("../../assets/gallery/*.mp4", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const FRAMES: NonNullable<ArtLabel["frame"]>[] = ["wood", "black", "white", "gold"];

// "my-first_painting.jpg" -> "My First Painting"
const titleFromFile = (file: string) =>
  file
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

const ARTWORKS: Artwork[] = (() => {
  const all = Object.entries(files).map(([path, src]) => {
    const file = path.split("/").pop() as string;
    const video = videos[path.replace(/\.[^.]+$/, ".mp4")];
    return { file, src, video, ...(LABELS[file] ?? { title: titleFromFile(file) }) };
  });
  const order = Object.keys(LABELS);
  const rank = (f: string) => (order.includes(f) ? order.indexOf(f) : order.length);
  return all
    .sort((a, b) => rank(a.file) - rank(b.file) || a.file.localeCompare(b.file))
    .map((art, i) => ({ ...art, frame: art.frame ?? FRAMES[i % FRAMES.length] }));
})();

const WallLabel = ({ art, number }: { art: Artwork; number: number }) => (
  <div className="wall-label">
    <span className="wall-label-no">No. {String(number).padStart(2, "0")}</span>
    <h3>{art.title}</h3>
    {(art.medium || art.year) && (
      <p className="wall-label-meta">{[art.medium, art.year].filter(Boolean).join(", ")}</p>
    )}
    {art.place && <p className="wall-label-place">📍 {art.place}</p>}
    {art.note && <p className="wall-label-note">{art.note}</p>}
  </div>
);

const Lightbox = ({
  index,
  onClose,
  onMove,
}: {
  index: number;
  onClose: () => void;
  onMove: (step: number) => void;
}) => {
  const art = ARTWORKS[index];
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onMove]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={art.title} onClick={onClose}>
      <figure onClick={(e) => e.stopPropagation()}>
        {art.video ? (
          <video src={art.video} poster={art.src} aria-label={art.title} controls muted loop autoPlay playsInline />
        ) : (
          <img src={art.src} alt={art.title} />
        )}
        <figcaption>
          <WallLabel art={art} number={index + 1} />
        </figcaption>
      </figure>
      {ARTWORKS.length > 1 && (
        <>
          <button className="lightbox-nav prev" aria-label="Previous piece" onClick={(e) => { e.stopPropagation(); onMove(-1); }}>‹</button>
          <button className="lightbox-nav next" aria-label="Next piece" onClick={(e) => { e.stopPropagation(); onMove(1); }}>›</button>
        </>
      )}
      <button className="lightbox-close" aria-label="Close" onClick={onClose}>×</button>
    </div>
  );
};

const Gallery = () => {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const move = useCallback(
    (step: number) => setOpen((i) => (i === null ? i : (i + step + ARTWORKS.length) % ARTWORKS.length)),
    []
  );

  return (
    <div className="gallery-container">
      <header className="gallery-entrance">
        <span className="gallery-kicker">{EXHIBITION.kicker}</span>
        <h1>{EXHIBITION.title}</h1>
        <p>{EXHIBITION.subtitle}</p>
        <span className="gallery-count">
          {ARTWORKS.length > 0 ? `${ARTWORKS.length} ${ARTWORKS.length === 1 ? "piece" : "pieces"} on view` : "Opening soon"}
        </span>
        <AdventureSwitch />
      </header>

      {ARTWORKS.length > 0 ? (
        <ul className="gallery-wall">
          {ARTWORKS.map((art, i) => (
            <li key={art.file} className="exhibit" style={{ animationDelay: `${i * 90}ms` }}>
              {art.scan ? (
                <RobotVision src={art.src} video={art.video} alt={art.title} scan={art.scan} focus={art.focus} onExpand={() => setOpen(i)} />
              ) : (
                <button className={`art-frame frame-${art.frame}`} onClick={() => setOpen(i)} aria-label={`View ${art.title}`}>
                  <span className="art-mat">
                    <img
                      src={art.src}
                      alt={art.title}
                      loading="lazy"
                      style={{ objectPosition: art.focus ? `${art.focus[0]}% ${art.focus[1]}%` : undefined }}
                    />
                  </span>
                </button>
              )}
              <WallLabel art={art} number={i + 1} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="gallery-wall gallery-empty">
          {FRAMES.slice(0, 3).map((f) => (
            <div key={f} className={`art-frame frame-${f}`} aria-hidden="true">
              <span className="art-mat" />
            </div>
          ))}
          <p>The pieces are being hung. Come back soon.</p>
        </div>
      )}

      <RobotMode />

      {open !== null && <Lightbox index={open} onClose={close} onMove={move} />}
    </div>
  );
};

export default Gallery;
