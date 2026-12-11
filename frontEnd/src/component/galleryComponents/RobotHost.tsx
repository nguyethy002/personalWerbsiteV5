import { useEffect, useRef, useState } from "react";

// Tea-Bot, the mug from the site logo in its robot suit (see teaBot.ts for the
// one visitors wear), hosting the robot room. Its eyes follow the pointer, and
// it blushes when you tap it.
const LINES = [
  "beep boop! tap me",
  "eek! you tapped me.",
  "blushing.exe is running",
  "tea level: 100%",
  "i like your face.",
];

const RobotHost = () => {
  const ref = useRef<SVGSVGElement>(null);
  const [taps, setTaps] = useState(0);

  useEffect(() => {
    const look = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      const d = Math.hypot(dx, dy);
      const reach = d && Math.min(1, d / 160) / d;
      el.style.setProperty("--look-x", `${dx * reach * 9}px`);
      el.style.setProperty("--look-y", `${dy * reach * 5}px`);
    };
    window.addEventListener("pointermove", look, { passive: true });
    window.addEventListener("pointerdown", look, { passive: true });
    return () => {
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, []);

  return (
    <button
      type="button"
      className={`rb-bot${taps ? " is-shy" : ""}`}
      onClick={() => setTaps((n) => n + 1)}
      aria-label="Say hi to Tea-Bot"
    >
      <span className="rb-says" key={taps} aria-live="polite">
        {LINES[taps % LINES.length]}
      </span>
      <svg ref={ref} viewBox="0 0 240 200" aria-hidden="true">
        <defs>
          <linearGradient id="rb-pearl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#dfe7ea" />
            <stop offset="1" stopColor="#9fb0b8" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="#5eead4" strokeWidth="5" strokeLinecap="round">
          <path className="rb-steam" d="M92 34q-9-9 0-17t0-15" />
          <path className="rb-steam" d="M118 34q9-9 0-17t0-15" />
        </g>
        <g strokeLinejoin="round" strokeLinecap="round">
          <path
            d="M168 78c48-8 48 74-8 70"
            fill="none"
            stroke="#231f20"
            strokeWidth="26"
          />
          <path
            d="M168 78c48-8 48 74-8 70"
            fill="none"
            stroke="#cfd9dd"
            strokeWidth="15"
          />
          <path
            className="rb-arm"
            d="M42 118Q16 116 14 88"
            fill="none"
            stroke="#231f20"
            strokeWidth="9"
          />
          <path
            d="M36 50H174L166 160Q164 186 138 186H72Q46 186 44 160Z"
            fill="url(#rb-pearl)"
            stroke="#231f20"
            strokeWidth="6"
          />
          <ellipse
            cx="105"
            cy="50"
            rx="69"
            ry="15"
            fill="#d3e89a"
            stroke="#231f20"
            strokeWidth="6"
          />
          <path
            d="M150 55q6 24-2 36"
            fill="none"
            stroke="#231f20"
            strokeWidth="3"
          />
          <path
            d="M140 91h17l3 22h-23Z"
            fill="#f9a8d4"
            stroke="#231f20"
            strokeWidth="4"
          />
        </g>
        <rect
          x="54"
          y="78"
          width="100"
          height="56"
          rx="26"
          fill="#0a1f22"
          stroke="#5eead4"
          strokeWidth="4"
        />
        <g className="rb-blush" fill="#f9a8d4">
          <ellipse cx="70" cy="119" rx="10" ry="6" />
          <ellipse cx="138" cy="119" rx="10" ry="6" />
        </g>
        <g className="rb-eyes">
          <g className="rb-lids" fill="#5eead4">
            <ellipse cx="85" cy="103" rx="9" ry="12" />
            <ellipse cx="123" cy="103" rx="9" ry="12" />
          </g>
          <g fill="#fff">
            <circle cx="88" cy="98" r="3" />
            <circle cx="126" cy="98" r="3" />
          </g>
        </g>
        <path
          d="M97 118q7 7 14 0"
          fill="none"
          stroke="#5eead4"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="105" cy="158" r="13" fill="#e0a458" stroke="#231f20" strokeWidth="4" />
        <g fill="#5b3419">
          <circle cx="101" cy="154" r="2.4" />
          <circle cx="110" cy="156" r="2.4" />
          <circle cx="104" cy="163" r="2.4" />
        </g>
      </svg>
    </button>
  );
};

export default RobotHost;
