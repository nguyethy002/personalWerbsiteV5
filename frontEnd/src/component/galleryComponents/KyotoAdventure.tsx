import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AdventureSwitch from "./AdventureSwitch";
import KyotoSky from "./KyotoSky";
import { Charm, Omikuji, OmamoriRow } from "./KyotoCharms";
import { HERO, KYOTO, SCENES, KyotoScene } from "./Kyoto.data";
import "../../styles/gallery/Kyoto.scss";

// Plays once when the scene scrolls into view
const useSeen = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
};

// One photo, shown as is. Its title sits above it and its line below it,
// on the sky, so nothing covers the picture.

const Frame = ({
  scene,
  hero = false,
}: {
  scene: KyotoScene;
  hero?: boolean;
}) => {
  const { ref, seen } = useSeen<HTMLElement>();
  return (
    <section
      ref={ref}
      className={`kyo-scene${hero ? " kyo-hero" : ""}${scene.wide || scene.pair ? " kyo-broad" : ""}${seen ? " seen" : ""}`}
    >
      <h2 className="kyo-title">
        <span className="kyo-title-jp">{scene.jp}</span>
        <span className="kyo-title-en">{scene.place}</span>
      </h2>
      <div className={`kyo-photos${scene.pair ? " kyo-pair" : ""}`}>
        {[scene, scene.pair].map(
          (photo, n) =>
            photo && (
              <div
                key={photo.src}
                className={`kyo-frame${scene.wide ? " kyo-wide" : ""}`}
              >
                <img
                  src={photo.src}
                  alt={`${scene.place}, Kyoto${scene.pair ? ` (${n + 1} of 2)` : ""}`}
                  loading={hero ? "eager" : "lazy"}
                  style={{ objectPosition: photo.focus }}
                />
              </div>
            ),
        )}
      </div>
      <p className="kyo-line">{scene.line}</p>
    </section>
  );
};

const KyotoAdventure = () => {
  const end = useSeen<HTMLDivElement>();
  return (
    <div className="kyo-container">
      <KyotoSky />
      <header className="kyo-entrance">
        <OmamoriRow />
        <span className="kyo-kicker">{KYOTO.kicker}</span>
        <h1>
          {KYOTO.title} <span className="jp">{KYOTO.jp}</span>
        </h1>
        <p>{KYOTO.subtitle}</p>
        <AdventureSwitch />
      </header>

      <Frame scene={HERO} hero />

      {SCENES.map((scene, i) => (
        <Fragment key={scene.src}>
          {i % 3 === 0 && <Charm index={i / 3} />}
          <Frame scene={scene} />
        </Fragment>
      ))}

      <div ref={end.ref} className={`kyo-end${end.seen ? " seen" : ""}`}>
        <p>{KYOTO.end}</p>
        <p className="kyo-omikuji-intro">
          before you go, draw an omikuji (a fortune slip), like at a shrine:
        </p>
        <Omikuji />
        <Link to="/adventure" className="kyo-back">
          ← back to the robots
        </Link>
        {/* A quiet nod to Demon Slayer: a tiny checkered mark and Rengoku's line */}
        <p className="kyo-sign">
          <span className="kyo-sign-mark" aria-hidden="true" />
          <span lang="ja">心を燃やせ</span>
          <span className="kyo-sign-en">set your heart ablaze</span>
        </p>
      </div>
    </div>
  );
};

export default KyotoAdventure;
