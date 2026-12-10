import { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import AdventureSwitch from "./AdventureSwitch";
import useSeen from "./useSeen";
import { HERO, MEMORIES, NOTES, TOKYO, TRIP, TokyoScene } from "./Tokyo.data";
import "../../styles/gallery/Tokyo.scss";

// Tokyo adventure: a Doraemon-inspired page in sky blue, white, red and a
// little yellow, with round shapes and thick outlines like a cartoon. No
// characters are drawn here; they only appear in the photos.

// The pink door: swings open by itself when ready, and you can close it again
const PinkDoor = ({ ready = true }: { ready?: boolean }) => {
  const [closed, setClosed] = useState(false);
  const open = ready && !closed;
  return (
    <button
      type="button"
      className={`tk-door${open ? " open" : ""}`}
      onClick={() => setClosed((c) => !c)}
      aria-label={open ? "Close the pink door" : "Open the pink door"}
      aria-pressed={open}
    >
      <span className="tk-door-inside" aria-hidden="true" />
      <span className="tk-door-panel" aria-hidden="true">
        <span className="tk-door-knob" />
      </span>
    </button>
  );
};

// A little golden bell, for the sign-off
const Bell = () => (
  <svg className="tk-bell" viewBox="0 0 40 40" aria-hidden="true">
    <circle
      cx="20"
      cy="20"
      r="16"
      fill="#ffd21f"
      stroke="#1b2a4a"
      strokeWidth="2.5"
    />
    <path d="M5 16 H35" stroke="#1b2a4a" strokeWidth="2.5" />
    <circle cx="20" cy="25" r="3" fill="#1b2a4a" />
    <path d="M20 28 V35" stroke="#1b2a4a" strokeWidth="2.5" />
  </svg>
);

// One photo (or a pair), popping up like a gadget out of a pocket
const Frame = ({
  scene,
  hero = false,
}: {
  scene: TokyoScene;
  hero?: boolean;
}) => {
  const { ref, seen } = useSeen<HTMLElement>();
  const photos = [scene, scene.pair].filter(Boolean) as {
    src: string;
    alt: string;
    focus?: string;
  }[];
  return (
    <section
      ref={ref}
      className={`tk-scene${hero ? " tk-hero" : ""}${scene.wide || scene.pair ? " tk-broad" : ""}${seen ? " seen" : ""}`}
    >
      <h2 className="tk-title">
        <span className="tk-title-jp" lang="ja">
          {scene.jp}
        </span>
        <span className="tk-title-en">{scene.place}</span>
      </h2>
      <div className={`tk-photos${scene.pair ? " tk-pair" : ""}`}>
        {photos.map((photo) => (
          <div
            key={photo.src}
            className={`tk-frame${scene.wide ? " tk-wide" : ""}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading={hero ? "eager" : "lazy"}
              style={{ objectPosition: photo.focus }}
            />
          </div>
        ))}
      </div>
      <p className="tk-line">{scene.line}</p>
    </section>
  );
};

// The door opens a second time, from the trip back to the memories
const DoorHome = () => {
  const { ref, seen } = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className="tk-home">
      <PinkDoor ready={seen} />
      <h2 className="tk-title">
        <span className="tk-title-jp" lang="ja">
          思い出
        </span>
        <span className="tk-title-en">memories</span>
      </h2>
      <p className="tk-line">{TOKYO.home}</p>
    </div>
  );
};

const TokyoAdventure = () => {
  const end = useSeen<HTMLDivElement>();
  return (
    <div className="tk-container">
      <div className="tk-sky" aria-hidden="true">
        <span className="tk-cloud" />
        <span className="tk-cloud" />
        <span className="tk-cloud" />
      </div>

      <header className="tk-entrance">
        <PinkDoor />
        <span className="tk-kicker">{TOKYO.kicker}</span>
        <h1>
          {TOKYO.title}{" "}
          <span className="jp" lang="ja">
            {TOKYO.jp}
          </span>
        </h1>
        <p>{TOKYO.subtitle}</p>
        <AdventureSwitch />
      </header>

      <Frame scene={HERO} hero />
      {TRIP.map((scene) => (
        <Frame key={scene.src} scene={scene} />
      ))}

      <DoorHome />

      {MEMORIES.map((scene, i) => (
        <Fragment key={scene.src}>
          {i > 0 && NOTES[i - 1] && <p className="tk-note">{NOTES[i - 1]}</p>}
          <Frame scene={scene} />
        </Fragment>
      ))}

      <div ref={end.ref} className={`tk-end${end.seen ? " seen" : ""}`}>
        <p>{TOKYO.end}</p>
        <Link to="/adventure" className="tk-back">
          ← back to the robots
        </Link>
        <p className="tk-sign">
          <Bell />
          <span lang="ja">ミカ</span>
        </p>
      </div>
    </div>
  );
};

export default TokyoAdventure;
