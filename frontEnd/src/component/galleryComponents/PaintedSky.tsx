import { useEffect, useRef } from "react";

// The Van Gogh page's background: a night sky made of brushstrokes. It starts
// nearly dark and paints itself as you scroll, like the wall at the show.
type Stroke = {
  x: number;
  y: number;
  angle: number;
  len: number;
  width: number;
  color: string;
  at: number; // how far down the page (0 to 1) this stroke gets painted
};

// Positions are fractions of the screen; r is a fraction of its shorter side
const SWIRLS = [
  { x: 0.3, y: 0.3, r: 0.42, dir: 1 },
  { x: 0.8, y: 0.45, r: 0.34, dir: -1 },
];
const STARS = [
  { x: 0.2, y: 0.16, r: 0.1 },
  { x: 0.9, y: 0.14, r: 0.12 },
  { x: 0.62, y: 0.1, r: 0.06 },
  { x: 0.95, y: 0.72, r: 0.07 },
  { x: 0.18, y: 0.7, r: 0.12 },
];
const BLUES = [
  "#1d3a8f",
  "#27519f",
  "#3a6fb8",
  "#6fa3d0",
  "#a9c8de",
  "#172a6b",
];
const GOLDS = ["#f5d04a", "#e8a72e", "#fbe9a0"];

// Same "random" numbers every time, so the sky doesn't change on resize
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const makeStrokes = (w: number, h: number): Stroke[] => {
  const rand = seeded(1889);
  const side = Math.min(w, h);
  const step = Math.max(13, Math.sqrt((w * h) / 3600));
  const pick = (list: string[]) => list[Math.floor(rand() * list.length)];
  const strokes: Stroke[] = [];

  for (let gy = 0; gy < h + step; gy += step) {
    for (let gx = 0; gx < w + step; gx += step) {
      const x = gx + (rand() - 0.5) * step;
      const y = gy + (rand() - 0.5) * step;
      // strokes flow along a soft wave, bending around the swirls
      const wave = Math.sin(x / (w * 0.22) + y / (h * 0.5)) * 0.55;
      let vx = Math.cos(wave);
      let vy = Math.sin(wave);
      for (const s of SWIRLS) {
        const dx = x - s.x * w;
        const dy = y - s.y * h;
        const d = Math.hypot(dx, dy) || 1;
        const pull = 2.6 * Math.exp(-((d / (s.r * side)) ** 2));
        vx += (-dy / d) * s.dir * pull;
        vy += (dx / d) * s.dir * pull;
      }
      if (STARS.some((s) => Math.hypot(x - s.x * w, y - s.y * h) < s.r * side))
        continue;
      strokes.push({
        x,
        y,
        angle: Math.atan2(vy, vx),
        len: step * (1.5 + rand() * 1.3),
        width: step * (0.2 + rand() * 0.22),
        color: pick(BLUES),
        // painted roughly left to right, like someone walking along the wall
        at: Math.min(1, (x / w) * 0.6 + rand() * 0.4) * 0.85,
      });
    }
  }

  STARS.forEach((s, n) => {
    for (let ring = 0.08; ring <= 1; ring += 0.13) {
      const count = Math.max(
        4,
        Math.round((ring * s.r * side * 2 * Math.PI) / 13),
      );
      for (let i = 0; i < count; i++) {
        // wobble each dab so the halo looks hand-painted, not drawn by compass
        const a = ((i + rand() * 0.8) / count) * Math.PI * 2;
        const r = (ring + (rand() - 0.5) * 0.12) * s.r * side;
        strokes.push({
          x: s.x * w + Math.cos(a) * r,
          y: s.y * h + Math.sin(a) * r,
          angle: a + Math.PI / 2,
          len: 10 + rand() * 9,
          width: 2.5 + rand() * 3,
          color: ring > 0.7 ? pick(BLUES.slice(2, 5)) : pick(GOLDS),
          at: 0.05 + n * 0.17 + ring * 0.1,
        });
      }
    }
  });
  return strokes;
};

const PaintedSky = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let strokes: Stroke[] = [];
    let shown = 0;
    let frame = 0;

    const target = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (const s of strokes) {
        // a faint first coat is always there; the scroll adds the rest
        const on = Math.min(1, Math.max(0, (shown - s.at) / 0.15 + 0.5));
        ctx.globalAlpha = 0.16 + on * 0.59;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        const half = (s.len * (0.4 + on * 0.6)) / 2;
        const dx = Math.cos(s.angle) * half;
        const dy = Math.sin(s.angle) * half;
        ctx.beginPath();
        ctx.moveTo(s.x - dx, s.y - dy);
        ctx.lineTo(s.x + dx, s.y + dy);
        ctx.stroke();
      }
    };

    const tick = () => {
      frame = 0;
      const goal = still ? 1 : target();
      const gap = goal - shown;
      shown = still || Math.abs(gap) < 0.002 ? goal : shown + gap * 0.12;
      draw();
      if (shown !== goal) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const newW = canvas.clientWidth;
      const newH = canvas.clientHeight;
      if (newW === w && newH === h) return;
      w = newW;
      h = newH;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      strokes = makeStrokes(w, h);
      draw();
      wake();
    };

    resize();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="vg-sky" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
};

export default PaintedSky;
