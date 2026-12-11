import { Fragment } from "react";
import { Link } from "react-router-dom";
import AdventureSwitch from "./AdventureSwitch";
import SunsetPlanet from "./SunsetPlanet";
import {
  Dunes,
  LessonMark,
  PaintBox,
  Rim,
  Sketch,
  Trail,
  Wash,
} from "./PrinceDrawings";
import useSeen from "./useSeen";
import { LESSONS, Planet, PLANETS, PRINCE } from "./Prince.data";
import "../../styles/gallery/Prince.scss";

// Each planet's paint colors, and what grows on it (and at what angle)
const LOOKS: { colors: [string, string]; grows: [Sketch, number][] }[] = [
  { colors: ["#f7c3c4", "#fbe0a6"], grows: [["rose", 38]] },
  { colors: ["#bcdcf0", "#fbe6a2"], grows: [["star", -34]] },
  { colors: ["#e6d2b5", "#bcd9ec"], grows: [["hat", -22]] },
  { colors: ["#f9d0b8", "#c5e3da"], grows: [["grass", -30]] },
  { colors: ["#a9d3ee", "#cfe6bb"], grows: [["lamp", 32]] },
  { colors: ["#f9cfa0", "#cfe3b4"], grows: [["rose", -34]] },
  { colors: ["#f5bfae", "#c9dff0"], grows: [["volcano", 36]] },
  { colors: ["#b9e0ea", "#fbe3a0"], grows: [["star", 34]] },
];

const PlanetPhoto = ({ planet, i }: { planet: Planet; i: number }) => {
  const { ref, seen } = useSeen<HTMLElement>();
  const look = LOOKS[i % LOOKS.length];
  return (
    <section ref={ref} className={`pr-planet${seen ? " seen" : ""}`}>
      <div className="pr-globe">
        <Wash colors={look.colors} />
        <img
          src={planet.src}
          alt={planet.alt}
          width={1100}
          height={1100}
          loading={i === 0 ? "eager" : "lazy"}
        />
        <Rim grows={look.grows} />
      </div>
      <div className="pr-caption">
        <h2>{planet.name}</h2>
        <p>{planet.line}</p>
      </div>
    </section>
  );
};

const Lesson = ({ after }: { after: string }) => {
  const lesson = LESSONS[after];
  if (!lesson) return null;
  return (
    <div className="pr-lesson" lang="vi">
      <LessonMark name={lesson.sketch} />
      <h2>{lesson.title}</h2>
      <p>{lesson.text}</p>
    </div>
  );
};

const PrinceAdventure = () => {
  const end = useSeen<HTMLDivElement>();
  return (
    <div className="pr-container">
      <div className="pr-paper" aria-hidden="true" />
      <PaintBox />
      <header className="pr-entrance">
        <span className="pr-kicker">{PRINCE.kicker}</span>
        <h1>{PRINCE.title}</h1>
        <p>{PRINCE.subtitle}</p>
        <AdventureSwitch />
      </header>

      <SunsetPlanet />

      {PLANETS.map((planet, i) => (
        <Fragment key={planet.name}>
          {i > 0 && <Trail flip={i % 2 === 0} />}
          <PlanetPhoto planet={planet} i={i} />
          <Lesson after={planet.name} />
        </Fragment>
      ))}

      <div ref={end.ref} className={`pr-end${end.seen ? " seen" : ""}`}>
        <Dunes />
        <figure>
          <blockquote>
            {PRINCE.quote.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </blockquote>
          <figcaption>{PRINCE.quoteBy}</figcaption>
        </figure>
        <Link to="/adventure" className="pr-back">
          ← back to the robots
        </Link>
      </div>
    </div>
  );
};

export default PrinceAdventure;
