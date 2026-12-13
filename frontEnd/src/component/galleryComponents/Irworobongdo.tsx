import { useEffect, useState } from "react";

// The Sun, Moon and Five Peaks (일월오봉도), the folding screen that stood
// behind the king's throne in Joseon palaces. My own simple drawing of the
// traditional motif: moon on the left, sun on the right, five peaks,
// two waterfalls, red pines at the sides and waves along the bottom.

const PEAKS = [
  // x of the top, y of the top, half width at the base
  { x: 800, y: 300, w: 300 },
  { x: 500, y: 420, w: 230 },
  { x: 1100, y: 420, w: 230 },
  { x: 250, y: 520, w: 200 },
  { x: 1350, y: 520, w: 200 },
];
const BASE = 860;

// A rounded peak, and smaller copies of it inside, like the painted bands.
const peak = (x: number, y: number, w: number, k: number) => {
  const top = y + (BASE - y) * k;
  const hw = w * (1 - k * 0.85);
  return `M${x - hw},${BASE} C${x - hw * 0.55},${top + (BASE - top) * 0.35} ${x - hw * 0.2},${top} ${x},${top} C${x + hw * 0.2},${top} ${x + hw * 0.55},${top + (BASE - top) * 0.35} ${x + hw},${BASE} Z`;
};

const Pine = ({ x, flip }: { x: number; flip?: boolean }) => (
  <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
    <path
      d="M0,1000 C10,880 -20,780 10,690 C30,620 0,560 20,500 C34,460 60,430 90,410"
      fill="none"
      stroke="#8a3a24"
      strokeWidth="26"
      strokeLinecap="round"
    />
    <path d="M14,640 C60,620 110,600 160,610" fill="none" stroke="#8a3a24" strokeWidth="12" strokeLinecap="round" />
    <path d="M18,540 C-20,520 -60,510 -100,520" fill="none" stroke="#8a3a24" strokeWidth="10" strokeLinecap="round" />
    {[
      [90, 400, 110], [170, 600, 90], [-100, 510, 80], [30, 470, 70], [60, 640, 60],
    ].map(([cx, cy, r], i) => (
      <g key={i}>
        <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.42} fill="#24503a" />
        <ellipse cx={cx} cy={cy - r * 0.12} rx={r * 0.8} ry={r * 0.26} fill="#2f6a4b" />
        <path
          d={`M${cx - r * 0.7},${cy} Q${cx},${cy - r * 0.3} ${cx + r * 0.7},${cy}`}
          fill="none"
          stroke="#cfe3c8"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
      </g>
    ))}
  </g>
);

// On a narrow (portrait) screen only the middle of the painting shows, so the
// sun and moon move in toward the center peak.
const useNarrow = () => {
  const q = "(max-aspect-ratio: 1/1)";
  const [narrow, setNarrow] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setNarrow(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return narrow;
};

const Irworobongdo = () => {
  const narrow = useNarrow();
  const [moonX, sunX, y, r] = narrow ? [598, 1002, 58, 26] : [330, 1270, 210, 62];
  return (
  <svg className="jo-screen-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="jo-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#101b2c" />
        <stop offset="0.6" stopColor="#1a3047" />
        <stop offset="1" stopColor="#1f3a4c" />
      </linearGradient>
      <linearGradient id="jo-peak" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3f8a72" />
        <stop offset="1" stopColor="#1f4f45" />
      </linearGradient>
      <radialGradient id="jo-glow">
        <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="1600" height="1000" fill="url(#jo-sky)" />

    {/* moon (left) and sun (right) */}
    <circle cx={moonX} cy={y} r={r * 2.4} fill="url(#jo-glow)" />
    <circle cx={moonX} cy={y} r={r} fill="#efe6cf" />
    <circle cx={sunX} cy={y} r={r * 2.4} fill="url(#jo-glow)" />
    <circle cx={sunX} cy={y} r={r} fill="#c4382b" />

    {/* five peaks, the far ones first */}
    {[...PEAKS].reverse().map((p, i) => (
      <g key={i}>
        <path d={peak(p.x, p.y, p.w, 0)} fill="url(#jo-peak)" />
        {[0.22, 0.42, 0.6].map((k) => (
          <path key={k} d={peak(p.x, p.y, p.w, k)} fill="none" stroke="#d9ead8" strokeOpacity="0.28" strokeWidth="3" />
        ))}
      </g>
    ))}

    {/* waterfalls between the peaks */}
    {[640, 960].map((x) => (
      <g key={x} stroke="#e8f0ec" strokeOpacity="0.55" strokeWidth="3" fill="none">
        <path d={`M${x},560 C${x - 6},650 ${x + 6},740 ${x},860`} />
        <path d={`M${x + 10},590 C${x + 4},680 ${x + 14},760 ${x + 10},860`} />
      </g>
    ))}

    <Pine x={70} />
    <Pine x={1530} flip />

    {/* waves */}
    <rect y="850" width="1600" height="150" fill="#1c4766" />
    {[0, 1, 2].map((row) => (
      <g key={row} fill="none" stroke="#e6eef0" strokeOpacity={0.5 - row * 0.12} strokeWidth="3">
        {Array.from({ length: 18 }, (_, i) => {
          const x = i * 96 - (row % 2) * 48;
          const y = 880 + row * 40;
          return <path key={i} d={`M${x},${y + 20} C${x + 20},${y - 6} ${x + 60},${y - 6} ${x + 70},${y + 10} C${x + 60},${y + 4} ${x + 48},${y + 8} ${x + 50},${y + 16}`} />;
        })}
      </g>
    ))}
  </svg>
  );
};

export default Irworobongdo;
