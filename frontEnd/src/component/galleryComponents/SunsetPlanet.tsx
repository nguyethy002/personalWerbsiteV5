import { useState } from "react";
import { sunsetLine } from "./Prince.data";

// A planet so small that moving the chair a few steps brings back the sunset.
// Each tap turns the planet under the chair and replays the sun going down.
const SunsetPlanet = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="pr-sunset">
      <svg viewBox="0 0 320 300" aria-hidden="true">
        {/* the painted sky: dusk, with daylight washing over it on each tap */}
        <g filter="url(#pr-paint)">
          <ellipse cx="160" cy="150" rx="205" ry="122" fill="#f6b9a6" />
          <ellipse cx="205" cy="190" rx="160" ry="72" fill="#fbd98f" />
          <ellipse
            cx="110"
            cy="85"
            rx="135"
            ry="52"
            fill="#c9b4dc"
            opacity="0.8"
          />
        </g>
        {count > 0 && (
          <g key={`day-${count}`} className="pr-day">
            <ellipse
              cx="160"
              cy="150"
              rx="212"
              ry="128"
              fill="#b5dcf3"
              filter="url(#pr-paint)"
            />
          </g>
        )}
        <g key={count} className={count > 0 ? "pr-sun setting" : "pr-sun"}>
          <circle
            cx="238"
            cy="150"
            r="32"
            fill="#ffc94d"
            stroke="#2b3350"
            strokeWidth="2"
          />
        </g>
        <g
          className="pr-ground"
          style={{ transform: `rotate(${count * -60}deg)` }}
        >
          <circle
            cx="160"
            cy="200"
            r="84"
            fill="#fdf3dc"
            stroke="#2b3350"
            strokeWidth="2.4"
          />
          <circle cx="126" cy="178" r="11" fill="#f0dcb4" />
          <circle cx="190" cy="226" r="15" fill="#f0dcb4" />
          <circle cx="146" cy="246" r="7" fill="#f0dcb4" />
          <circle cx="196" cy="172" r="6" fill="#f0dcb4" />
          {/* everything grows at 30, 90, 150... degrees; each tap turns the
              planet 60, so nothing ever ends up under the chair */}
          {/* a rose */}
          <g transform="rotate(-30 160 200)">
            <path d="M160 118 V92" stroke="#5f8a4c" strokeWidth="3" />
            <path d="M160 108 q12 -2 13 -11 q-11 1 -13 11" fill="#5f8a4c" />
            <circle cx="160" cy="86" r="9" fill="#e2566c" />
            <path
              d="M155 86 a5 5 0 1 1 5 5 a3 3 0 1 1 1 -5"
              fill="none"
              stroke="#2b3350"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
          {/* two small volcanoes */}
          <path
            d="M145 118 L153 100 H165 L174 118 Z"
            fill="#e3b48c"
            stroke="#2b3350"
            strokeWidth="2"
            transform="rotate(-90 160 200)"
          />
          <path
            d="M148 118 L154 106 H163 L170 118 Z"
            fill="#e3b48c"
            stroke="#2b3350"
            strokeWidth="2"
            transform="rotate(150 160 200)"
          />
          {/* grass */}
          {[30, 90, 210].map((a) => (
            <path
              key={a}
              d="M152 118 l-3 -9 M158 117 v-11 M164 118 l4 -9"
              stroke="#7d9a56"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${a} 160 200)`}
            />
          ))}
        </g>
        {/* the chair, turned toward the sun */}
        <g
          key={`chair-${count}`}
          className={count > 0 ? "pr-chair moved" : "pr-chair"}
        >
          <path
            d="M147 84 V117 M147 102 H171 M170 102 V117"
            fill="none"
            stroke="#2b3350"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        move the chair
      </button>
      <p aria-live="polite">{sunsetLine(count)}</p>
    </div>
  );
};

export default SunsetPlanet;
