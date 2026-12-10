import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AdventureSwitch from "./AdventureSwitch";
import PaintedSky from "./PaintedSky";
import useSeen from "./useSeen";
import { Piece, SCENES, VANGOGH, VanGoghScene } from "./VanGogh.data";
import "../../styles/gallery/VanGogh.scss";

// A silent looping clip. It plays only while on screen; tap it to pause.
const Clip = ({ piece }: { piece: Piece }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (paused) {
      video.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // play() is refused in some power-saving modes; the poster stays then
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [paused]);

  return (
    <button
      type="button"
      className="vg-clip"
      onClick={() => setPaused((p) => !p)}
      aria-label={`${paused ? "Play" : "Pause"} video: ${piece.alt}`}
    >
      <video
        ref={ref}
        src={piece.src}
        poster={piece.poster}
        width={piece.w}
        height={piece.h}
        muted
        loop
        playsInline
        preload="none"
      />
      {paused && (
        <span className="vg-play" aria-hidden="true">
          ▶
        </span>
      )}
    </button>
  );
};

// One or two pieces in gold frames, with a museum wall label beside them
const Hanging = ({ scene, first }: { scene: VanGoghScene; first: boolean }) => {
  const { ref, seen } = useSeen<HTMLElement>();
  // strip: one very wide picture; the label goes underneath
  const strip =
    scene.pieces.length > 1 || scene.pieces[0].w / scene.pieces[0].h > 2;
  return (
    <section
      ref={ref}
      className={`vg-scene${strip ? " vg-strip" : ""}${scene.pieces[0].h > scene.pieces[0].w ? " vg-tall" : ""}${seen ? " seen" : ""}`}
    >
      <div className="vg-pieces">
        {scene.pieces.map((piece) => (
          <div
            key={piece.src}
            className="vg-frame"
            style={{ flexGrow: (piece.w / piece.h) * 10 }}
          >
            {piece.poster ? (
              <Clip piece={piece} />
            ) : (
              <img
                src={piece.src}
                alt={piece.alt}
                width={piece.w}
                height={piece.h}
                loading={first ? "eager" : "lazy"}
              />
            )}
          </div>
        ))}
      </div>
      <div className="vg-label">
        <h2>{scene.title}</h2>
        <p>{scene.line}</p>
      </div>
    </section>
  );
};

const VanGoghAdventure = () => {
  const end = useSeen<HTMLDivElement>();
  return (
    <div className="vg-container">
      <PaintedSky />
      <header className="vg-entrance">
        <span className="vg-kicker">{VANGOGH.kicker}</span>
        <h1>{VANGOGH.title}</h1>
        <p>{VANGOGH.subtitle}</p>
        <AdventureSwitch />
      </header>

      {SCENES.map((scene, i) => (
        <Hanging key={scene.title} scene={scene} first={i === 0} />
      ))}

      <div ref={end.ref} className={`vg-end${end.seen ? " seen" : ""}`}>
        <p>{VANGOGH.end}</p>
        <Link to="/adventure" className="vg-back">
          ← back to the robots
        </Link>
        <p className="vg-sign">Thy</p>
      </div>
    </div>
  );
};

export default VanGoghAdventure;
