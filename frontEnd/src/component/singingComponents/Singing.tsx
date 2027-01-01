import { useState } from "react";
import { Link } from "react-router-dom";
import { useTape } from "../booksComponents/useTape";
import { TAKES } from "./Singing.data";
import "../../styles/singing/Singing.scss";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// My voice memos on a black page: my name, a player, and nothing else.
// The site menu hides itself here (see Sidebar.tsx).
const Singing = () => {
  const [current, setCurrent] = useState("");
  const { state, progress, play, toggle, seek } = useTape();

  return (
    <main className="sg-page">
      <h1>tea</h1>
      {TAKES.map((take) => {
        const mine = take.id === current;
        const playing = mine && state === "playing";
        const live = playing || (mine && state === "paused");
        const at = live ? progress * take.seconds : 0;
        return (
          <section key={take.id} className="sg-take" aria-label={take.title}>
            {TAKES.length > 1 && <h2>{take.title}</h2>}
            <div className="sg-player">
              <button
                type="button"
                aria-label={playing ? "Pause" : "Play"}
                onClick={() => {
                  if (live) return toggle();
                  setCurrent(take.id);
                  play(take.src);
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
                </svg>
              </button>
              <span className="sg-time">
                {clock(at)} / {clock(take.seconds)}
              </span>
              <input
                type="range"
                min={0}
                max={take.seconds}
                step={0.1}
                value={at}
                disabled={!live}
                style={{ ["--at" as string]: `${(at / take.seconds) * 100}%` }}
                aria-label="Move through the recording"
                aria-valuetext={clock(at)}
                onChange={(e) => seek(Number(e.target.value) / take.seconds)}
              />
            </div>
          </section>
        );
      })}
      <Link className="sg-back" to="/books">
        Back to my bookshelf
      </Link>
    </main>
  );
};

export default Singing;
