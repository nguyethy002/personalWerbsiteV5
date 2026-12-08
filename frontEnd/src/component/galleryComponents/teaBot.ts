// Tea, the mug character from the site logo, in a robot suit, worn by the
// visitor: their head pokes up out of the tea, inside the suit's glass helmet,
// so their face stays visible. The character reuses the logo's own SVG paths, so
// every coordinate here is in the logo's units (the mug is ~34 units wide).
// The suit assembles piece by piece while `suit` runs from 0 to 1.

export type Face = { x: number; y: number; w: number; roll: number };

type Pt = [number, number];

const TEAL = "#5eead4";
const PINK = "#f9a8d4";
const INK = "#231f20";
const FACE_TO_MUG = 2; // mug width, in tracked face widths (about shoulder width)
const CHIN_BELOW_EYES = 0.75; // in face widths
const MUG_W = 34.3;
const ANCHOR: Pt = [19.6, 10.7]; // back of the mug's rim: sits just under the visitor's chin
const CORE: Pt = [10, 33.4]; // glowing chest light

// ---- Paths copied from the logo (src/assets/LogoAnimated.svg) ----
const HANDLE = new Path2D(
  "M36.35,21.85a4.1,4.1,0,0,1,4.81-1.52c2.14.91,3.22,3.77,2.69,6a4.94,4.94,0,0,1-2.2,2.94,5.57,5.57,0,0,1-5.3.28 M36.9,23.18c1.75-1.11,3.54-.78,4.23.37a3,3,0,0,1,.17,2.37,3.6,3.6,0,0,1-4.32,2"
);
const MUG = new Path2D(
  "M36.56,16.53a3.71,3.71,0,0,1-2.7,1.1,3.75,3.75,0,0,1-3.29-1.83,3.81,3.81,0,0,1-2.09.6,3.74,3.74,0,0,1-3.06-1.49,3.85,3.85,0,0,1-6.23-.42,3.88,3.88,0,0,1-5.57.12,3.7,3.7,0,0,1-2.91,1.31,4.46,4.46,0,0,1-1.12-.15A3.81,3.81,0,0,1,6.07,18,3.78,3.78,0,0,1,2.72,16.1,7.75,7.75,0,0,0,2.48,18V34.84a7.27,7.27,0,0,0,1.64,4.59,5.18,5.18,0,0,0,4,1.9H31.13c3.08,0,5.58-2.9,5.58-6.49V18A7.67,7.67,0,0,0,36.56,16.53Z"
);
const ARM_R = new Path2D(
  "M27.06,35.44c-2.51,2.25-4.31,2.47-5.54,2.18-1.65-.4-2.68-1.84-3.34-1.33s-.47,2.15.08,3.23,1.61,1.44,6.28,1.7c1.44.08,3.45.15,5.87.1"
);
const ARM_L = new Path2D(
  "M7.46,37.45c-1.13.7-2.68,1.35-4.07.69-1.21-.58-1.73-1.89-2.17-1.72-.75.29-1.14,3,0,4.23a2.46,2.46,0,0,0,1.89.6c1.54.06,3.5.11,5.81.07"
);
const STRING = new Path2D(
  "M42.16,36.53a6.59,6.59,0,0,1-6.5.85c-3.5-1.6-5.15-6.22-5.4-7-1.7-4.95-.62-9.45-2.34-10.75a2,2,0,0,0-2.29.15l-.85.62"
);
const TAG = new Path2D("M47.94,42.19L43.13,40.24L41.91,36.72L44.05,34.15L49.01,36.16Z");
const TEA = new Path2D(
  "M4.39,17.52c0-.84,4.19-1.48,7.54-1.51a51.35,51.35,0,0,1,6.66.5c3.41.34,3.8.48,5.53.51,2.49.05,3-.21,5.34-.19,2.08,0,5.52,0,5.6.57s-4.64,2-8.79,2.8c0,0-10.55,2-20.52-1.75C5.13,18.22,4.37,17.89,4.39,17.52Z"
);

// ---- Helpers ----
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeBack = (t: number) => {
  const x = clamp01(t);
  const c = 1.7;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
const smooth = (t: number) => t * t * (3 - 2 * t);

// Value of a looping keyframe animation (like the logo's CSS) at phase u in [0, 1)
const keys = (u: number, stops: Pt[]) => {
  for (let i = 1; i < stops.length; i++) {
    const [u1, v1] = stops[i];
    const [u0, v0] = stops[i - 1];
    if (u <= u1) return v0 + (v1 - v0) * smooth((u - u0) / (u1 - u0 || 1));
  }
  return stops[stops.length - 1][1];
};
const phase = (now: number, ms: number) => (now % ms) / ms;
const deg = (d: number) => (d * Math.PI) / 180;

const pearl = (ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number) => {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.35, "#eef2f3");
  g.addColorStop(0.7, "#c9d2d6");
  g.addColorStop(1, "#8e9aa1");
  return g;
};
const graphite = (ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number) => {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, "#4b5560");
  g.addColorStop(0.5, "#262d35");
  g.addColorStop(1, "#11151a");
  return g;
};

const bolt = (ctx: CanvasRenderingContext2D, x: number, y: number, r = 0.55) => {
  const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(1, "#6b7680");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
};

const polyline = (ctx: CanvasRenderingContext2D, pts: Pt[]) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
};

// A teal circuit line with an energy pulse running along it. `px` is canvas
// pixels per logo unit (shadowBlur ignores the transform).
const glowLine = (ctx: CanvasRenderingContext2D, pts: Pt[], P: number, now: number, px: number) => {
  if (P <= 0) return;
  ctx.save();
  ctx.strokeStyle = TEAL;
  ctx.shadowColor = TEAL;
  ctx.shadowBlur = 2 * px * P;
  ctx.lineWidth = 0.45;
  ctx.globalAlpha *= 0.35 * P;
  polyline(ctx, pts);
  ctx.stroke();
  ctx.globalAlpha /= 0.35;
  ctx.setLineDash([2, 10]);
  ctx.lineDashOffset = -now / 45;
  ctx.lineWidth = 0.6;
  polyline(ctx, pts);
  ctx.stroke();
  ctx.restore();
};

// Each piece flies in from an offset during its own slice of the suit-up
const piece = (
  ctx: CanvasRenderingContext2D,
  suit: number,
  [start, end]: [number, number],
  [dx, dy]: Pt,
  draw: () => void
) => {
  const t = clamp01((suit - start) / (end - start));
  if (t <= 0) return;
  const k = 1 - easeBack(t);
  ctx.save();
  ctx.globalAlpha *= easeOut(t * 1.8);
  ctx.translate(dx * k, dy * k);
  draw();
  ctx.restore();
};

// ---- The character's own parts ----
const drawEyes = (ctx: CanvasRenderingContext2D, now: number, P: number, px: number) => {
  const blink = keys(phase(now, 4000), [
    [0, 1],
    [0.92, 1],
    [0.95, 0.1],
    [1, 1],
  ]);
  const base = ctx.globalAlpha;
  for (const x of [9.5, 22.05]) {
    ctx.save();
    ctx.translate(x, 25.48);
    ctx.scale(1, blink);
    if (P > 0) {
      ctx.save();
      ctx.fillStyle = TEAL;
      ctx.shadowColor = TEAL;
      ctx.shadowBlur = 3 * px * P;
      ctx.globalAlpha *= P;
      ctx.beginPath();
      ctx.ellipse(0, 0, 1.25, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = base * (1 - P);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(0, 0, 1.05, 2.05, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = base;
    ctx.fillStyle = P > 0 ? "#e6fffb" : "#fff";
    ctx.beginPath();
    ctx.arc(0.2, -0.88, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
};

const drawBlush = (ctx: CanvasRenderingContext2D) => {
  ctx.save();
  ctx.fillStyle = "#f9a8b4";
  ctx.globalAlpha *= 0.75;
  for (const x of [7.3, 24.3]) {
    ctx.beginPath();
    ctx.ellipse(x, 29.2, 1.9, 1.05, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
};

const drawCookie = (ctx: CanvasRenderingContext2D, now: number) => {
  const u = phase(now, 2400);
  const rot = keys(u, [
    [0, 0],
    [0.25, -8],
    [0.5, 0],
    [0.75, 8],
    [1, 0],
  ]);
  const grow = 1 + 0.06 * keys(u, [
    [0, 0],
    [0.25, 0],
    [0.5, 1],
    [0.75, 0],
    [1, 0],
  ]);
  ctx.save();
  ctx.translate(-7.6, 1.5);
  ctx.translate(24.2, 33.6);
  ctx.rotate(deg(rot));
  ctx.scale(grow, grow);
  ctx.translate(-24.2, -33.6);
  // the bite: clip away two circles (counter-clockwise) from a box
  ctx.save();
  ctx.beginPath();
  ctx.rect(18, 27, 13, 13);
  ctx.moveTo(28.35, 30.6);
  ctx.arc(27.1, 30.6, 1.25, 0, Math.PI * 2, true);
  ctx.moveTo(28.65, 32.4);
  ctx.arc(27.6, 32.4, 1.05, 0, Math.PI * 2, true);
  ctx.clip();
  ctx.fillStyle = "#d99a5b";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.arc(24.2, 33.2, 3.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#e8b57a";
  ctx.beginPath();
  ctx.arc(24.2, 33.2, 2.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#5b3a29";
  for (const [x, y, r] of [
    [23, 32.1, 0.5],
    [25.1, 33.9, 0.5],
    [23.2, 34.6, 0.42],
    [25.3, 31.9, 0.35],
    [24.3, 33, 0.3],
  ]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // little hands holding it
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 0.9;
  for (const [x, a] of [
    [21.8, -25],
    [26.6, 25],
  ]) {
    ctx.beginPath();
    ctx.ellipse(x, 34.6, 1.45, 1.15, deg(a), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
};

const drawTea = (ctx: CanvasRenderingContext2D, now: number) => {
  const u = phase(now, 2400);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(19.6, 15.66, 16.4, 4.7, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.save();
  ctx.translate(19.6, 17);
  ctx.rotate(
    deg(
      keys(u, [
        [0, 0],
        [0.15, 5],
        [0.3, -3],
        [0.45, -5],
        [0.6, 3],
        [0.75, -1.5],
        [0.88, 0.8],
        [1, 0],
      ])
    )
  );
  ctx.translate(-19.6, -17);
  ctx.fillStyle = "#dae9ac";
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 1;
  ctx.fill(TEA);
  ctx.stroke(TEA);
  ctx.restore();
  const shine = keys(u, [
    [0, 0],
    [0.15, 3],
    [0.45, -3],
    [0.6, 2],
    [0.8, -0.8],
    [1, 0],
  ]);
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.beginPath();
  ctx.ellipse(11 + shine, 17.35, 3.2, 0.55, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

const drawTeabag = (ctx: CanvasRenderingContext2D, now: number) => {
  ctx.save();
  ctx.translate(27, 19);
  ctx.rotate(deg(0.5 - 4.5 * Math.cos(phase(now, 2600) * Math.PI * 2)));
  ctx.translate(-27, -19);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1;
  ctx.stroke(STRING);
  ctx.fillStyle = "#facc15";
  ctx.fill(TAG);
  ctx.stroke(TAG);
  // a tiny lightning bolt: this tea is powered
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.moveTo(45.9, 36.1);
  ctx.lineTo(44.6, 38.5);
  ctx.lineTo(45.6, 38.5);
  ctx.lineTo(45.1, 40.4);
  ctx.lineTo(46.6, 37.7);
  ctx.lineTo(45.6, 37.7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
};

// ---- The robot suit ----
const drawThrusters = (ctx: CanvasRenderingContext2D, now: number, P: number, px: number) => {
  for (const x of [12, 27.5]) {
    ctx.fillStyle = graphite(ctx, x - 2.4, 41, x + 2.4, 44.6);
    ctx.beginPath();
    ctx.moveTo(x - 2.4, 41);
    ctx.lineTo(x + 2.4, 41);
    ctx.lineTo(x + 1.6, 44.4);
    ctx.lineTo(x - 1.6, 44.4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#8e9aa1";
    ctx.lineWidth = 0.4;
    ctx.stroke();
    if (P > 0) {
      const len = 3.5 + 1.6 * Math.abs(Math.sin(now / 70 + x)) + 0.8 * Math.sin(now / 33 + x * 2);
      const g = ctx.createLinearGradient(0, 44.4, 0, 44.4 + len);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.3, TEAL);
      g.addColorStop(1, "rgba(249, 168, 212, 0)");
      ctx.save();
      ctx.globalAlpha *= P;
      ctx.fillStyle = g;
      ctx.shadowColor = TEAL;
      ctx.shadowBlur = 3 * px;
      ctx.beginPath();
      ctx.moveTo(x - 1.4, 44.4);
      ctx.quadraticCurveTo(x - 0.9, 44.4 + len * 0.6, x, 44.4 + len);
      ctx.quadraticCurveTo(x + 0.9, 44.4 + len * 0.6, x + 1.4, 44.4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
};

const drawTorso = (ctx: CanvasRenderingContext2D, now: number, P: number, px: number, pulse: number) => {
  ctx.save();
  ctx.clip(MUG);
  ctx.fillStyle = pearl(ctx, 2, 30, 30, 42);
  ctx.beginPath();
  ctx.moveTo(0, 31);
  ctx.quadraticCurveTo(19.6, 29.4, 40, 31);
  ctx.lineTo(40, 43);
  ctx.lineTo(0, 43);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#3b444c";
  ctx.lineWidth = 0.6;
  ctx.stroke();
  // panel seams
  ctx.strokeStyle = "rgba(60, 70, 78, 0.55)";
  ctx.lineWidth = 0.3;
  ctx.beginPath();
  ctx.moveTo(14, 30.6);
  ctx.lineTo(13.4, 41.5);
  ctx.moveTo(29, 30.8);
  ctx.lineTo(29.8, 41.5);
  ctx.moveTo(2, 38.6);
  ctx.quadraticCurveTo(19.6, 39.6, 37, 38.6);
  ctx.stroke();
  glowLine(ctx, [[3, 32.4], [12, 31.7], [27, 31.7], [36.5, 32.4]], P, now, px);
  bolt(ctx, 4.4, 34);
  bolt(ctx, 34.6, 34);
  ctx.restore();

  // chest core: a hexagonal light
  const [cx, cy] = CORE;
  const hex = (r: number): Pt[] =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as Pt;
    });
  ctx.fillStyle = "#0b1517";
  polyline(ctx, hex(1.7));
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#8e9aa1";
  ctx.lineWidth = 0.35;
  ctx.stroke();
  if (P > 0) {
    ctx.save();
    ctx.fillStyle = PINK;
    ctx.shadowColor = PINK;
    ctx.shadowBlur = 4 * px * P;
    ctx.globalAlpha *= P * (0.6 + 0.4 * pulse);
    polyline(ctx, hex(1.05));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
};

const drawMetalHandle = (ctx: CanvasRenderingContext2D, now: number, P: number, px: number) => {
  ctx.fillStyle = pearl(ctx, 36, 20, 44, 30);
  ctx.strokeStyle = "#3b444c";
  ctx.lineWidth = 0.8;
  ctx.fill(HANDLE, "evenodd");
  ctx.stroke(HANDLE);
  glowLine(ctx, [[38.2, 21.3], [41.3, 21.6], [42.9, 24.4], [42.2, 27.5], [39.6, 29.2]], P, now, px);
  bolt(ctx, 37.6, 21.9, 0.45);
  bolt(ctx, 37.4, 28.9, 0.45);
};

const VISOR = { x: 1.8, y: 21.5, w: 35.6, h: 7, r: 2.2 };

const drawVisor = (ctx: CanvasRenderingContext2D, now: number, P: number, px: number) => {
  const { x, y, w, h, r } = VISOR;
  // frame
  ctx.fillStyle = "#1b2228";
  ctx.beginPath();
  ctx.roundRect(x - 0.5, y - 0.5, w + 1, h + 1, r + 0.4);
  ctx.fill();
  // glass: light until the suit powers up, then smoked
  const glass = ctx.createLinearGradient(0, y, 0, y + h);
  glass.addColorStop(0, `rgba(14, 42, 51, ${0.35 + 0.6 * P})`);
  glass.addColorStop(1, `rgba(2, 6, 8, ${0.45 + 0.5 * P})`);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.clip();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = glass;
  ctx.fillRect(x, y, w, h);
  if (P > 0) {
    // hex grid
    ctx.strokeStyle = `rgba(94, 234, 212, ${0.16 * P})`;
    ctx.lineWidth = 0.15;
    const hr = 1.1;
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 24; col++) {
        const hx = x + col * hr * 1.5;
        const hy = y + row * hr * 1.732 + (col % 2 ? hr * 0.866 : 0);
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI / 3) * k;
          const qx = hx + Math.cos(a) * hr * 0.92;
          const qy = hy + Math.sin(a) * hr * 0.92;
          if (k) ctx.lineTo(qx, qy);
          else ctx.moveTo(qx, qy);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
    // readouts on the right of the visor
    ctx.fillStyle = `rgba(94, 234, 212, ${0.6 * P})`;
    for (let i = 0; i < 5; i++) {
      const bh = 1 + 3.2 * Math.abs(Math.sin(now / 300 + i * 1.3));
      ctx.fillRect(27 + i * 1.3, y + h - 1.2 - bh, 0.8, bh);
    }
    const scroll = (now / 60) % 5;
    for (let i = 0; i < 4; i++) {
      const ly = y + 1 + ((i * 1.4 + scroll) % 5);
      ctx.fillRect(33.4, ly, 1.2 + ((i * 37) % 3) * 0.6, 0.3);
    }
    // scan sweep
    const sx = 19.6 + Math.sin(now / 700) * 15;
    const sweep = ctx.createLinearGradient(sx - 3, 0, sx + 3, 0);
    sweep.addColorStop(0, "rgba(255,255,255,0)");
    sweep.addColorStop(0.5, `rgba(200, 255, 245, ${0.3 * P})`);
    sweep.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sweep;
    ctx.fillRect(sx - 3, y, 6, h);
  }
  // reflection streaks
  ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
  polyline(ctx, [[5, y], [8, y], [5.5, y + h], [2.5, y + h]]);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
  polyline(ctx, [[9.4, y], [10.4, y], [7.9, y + h], [6.9, y + h]]);
  ctx.fill();
  ctx.restore();
  // glowing rim
  ctx.save();
  ctx.strokeStyle = P > 0 ? `rgba(94, 234, 212, ${0.8 * P})` : "#3b444c";
  ctx.shadowColor = TEAL;
  ctx.shadowBlur = 2 * px * P;
  ctx.lineWidth = 0.35;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.stroke();
  ctx.restore();
};

const DOME = { cx: 19.6, cy: 15.66, rx: 19.5, top: 34, front: 5.6 }; // tall enough for a head

const drawDome = (ctx: CanvasRenderingContext2D, now: number, P: number, px: number) => {
  const { cx, cy, rx, top, front } = DOME;
  const shape = () => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, top, 0, Math.PI, Math.PI * 2);
    ctx.ellipse(cx, cy, rx, front, 0, 0, Math.PI);
    ctx.closePath();
  };
  // glass
  const g = ctx.createRadialGradient(cx, cy - top * 0.45, 2, cx, cy - top * 0.45, top * 0.75);
  // mostly clear in the middle so the visitor's face shows; tinted at the edges
  g.addColorStop(0, "rgba(230, 255, 252, 0.04)");
  g.addColorStop(0.75, "rgba(94, 234, 212, 0.03)");
  g.addColorStop(1, `rgba(94, 234, 212, ${0.16 + 0.12 * P})`);
  ctx.fillStyle = g;
  shape();
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
  ctx.lineWidth = 0.45;
  ctx.stroke();
  // reflections
  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 0.8, top * 0.8, 0, deg(200), deg(238));
  ctx.stroke();
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 0.8, top * 0.8, 0, deg(245), deg(255));
  ctx.stroke();
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.beginPath();
  ctx.arc(cx + 10, cy - top * 0.72, 0.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // collar ring where the dome meets the mug
  ctx.save();
  ctx.strokeStyle = graphite(ctx, 0, cy - front, 0, cy + front);
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, front, 0, 0, Math.PI);
  ctx.stroke();
  ctx.strokeStyle = "rgba(154, 164, 171, 0.9)";
  ctx.lineWidth = 0.35;
  ctx.beginPath();
  ctx.ellipse(cx, cy - 0.55, rx, front, 0, deg(10), deg(170));
  ctx.stroke();
  ctx.restore();
  for (const a of [30, 70, 110, 150]) {
    bolt(ctx, cx + Math.cos(deg(a)) * rx, cy + Math.sin(deg(a)) * front, 0.45);
  }
  if (P > 0) {
    ctx.save();
    ctx.strokeStyle = TEAL;
    ctx.shadowColor = TEAL;
    ctx.shadowBlur = 2 * px * P;
    ctx.globalAlpha *= P;
    ctx.lineWidth = 0.5;
    ctx.setLineDash([2, 8]);
    ctx.lineDashOffset = -now / 45;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 0.3, rx, front, 0, deg(5), deg(175));
    ctx.stroke();
    ctx.restore();
  }
};

const drawEarHub = (ctx: CanvasRenderingContext2D, side: 1 | -1, now: number, P: number, px: number) => {
  const hx = DOME.cx + side * DOME.rx;
  const hy = DOME.cy;
  ctx.fillStyle = graphite(ctx, hx - 2.3, hy - 2.3, hx + 2.3, hy + 2.3);
  ctx.beginPath();
  ctx.arc(hx, hy, 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8e9aa1";
  ctx.lineWidth = 0.4;
  ctx.stroke();
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate((now / 900) * side);
  ctx.strokeStyle = P > 0 ? TEAL : "#4b5560";
  ctx.shadowColor = TEAL;
  ctx.shadowBlur = 2 * px * P;
  ctx.lineWidth = 0.5;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, 1.5, (i * Math.PI) / 3, (i * Math.PI) / 3 + 0.7);
    ctx.stroke();
  }
  ctx.restore();
  const core = ctx.createRadialGradient(hx, hy, 0, hx, hy, 0.8);
  core.addColorStop(0, P > 0 ? "#ffffff" : "#9aa4ab");
  core.addColorStop(1, P > 0 ? TEAL : "#4b5560");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(hx, hy, 0.75, 0, Math.PI * 2);
  ctx.fill();
};

const drawAntenna = (ctx: CanvasRenderingContext2D, now: number, P: number, px: number) => {
  const baseY = DOME.cy - DOME.top;
  ctx.save();
  ctx.translate(DOME.cx, baseY);
  ctx.rotate(Math.sin(now / 600) * 0.12);
  ctx.fillStyle = graphite(ctx, -2, -1.4, 2, 0.4);
  ctx.beginPath();
  ctx.roundRect(-2, -1.3, 4, 1.7, 0.6);
  ctx.fill();
  ctx.strokeStyle = "#4b5560";
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(0, -1.2);
  ctx.lineTo(0, -6.2);
  ctx.stroke();
  const blink = (Math.sin(now / 260) + 1) / 2;
  ctx.fillStyle = PINK;
  ctx.shadowColor = PINK;
  ctx.shadowBlur = 4 * px * Math.max(P, 0.3);
  ctx.globalAlpha *= 0.45 + 0.55 * blink * Math.max(P, 0.3);
  ctx.beginPath();
  ctx.arc(0, -7.3, 1.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

// Metal gauntlets over the character's little arms
const drawArms = (ctx: CanvasRenderingContext2D, armored: number) => {
  for (const arm of [ARM_R, ARM_L]) {
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.fill(arm);
    if (armored > 0) {
      ctx.save();
      ctx.globalAlpha *= armored;
      ctx.fillStyle = pearl(ctx, 0, 35, 0, 41.5);
      ctx.fill(arm);
      ctx.restore();
    }
    ctx.stroke(arm);
  }
  if (armored > 0) {
    ctx.save();
    ctx.globalAlpha *= armored;
    bolt(ctx, 3.4, 39.6, 0.4);
    bolt(ctx, 22.6, 39.6, 0.4);
    ctx.restore();
  }
};

export const drawTeaBot = (ctx: CanvasRenderingContext2D, f: Face, now: number, suit: number) => {
  const px = (f.w * FACE_TO_MUG) / MUG_W; // canvas pixels per logo unit
  const power = clamp01((suit - 0.82) / 0.18); // lights come on at the end
  const flicker = power < 1 ? (Math.sin(now / 23) > 0.2 ? 1 : 0.4) : 1;
  const P = power * flicker;
  const pulse = 0.5 + 0.5 * Math.sin(now / 420);
  const pop = clamp01(suit / 0.22); // Tea appears first, then the suit
  if (pop <= 0) return;

  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.rotate(f.roll);
  ctx.translate(0, f.w * CHIN_BELOW_EYES);
  ctx.scale(px, px);
  const grow = 0.4 + 0.6 * easeBack(pop);
  ctx.scale(grow, grow);
  ctx.translate(-ANCHOR[0], -ANCHOR[1]);
  ctx.globalAlpha = easeOut(pop * 1.5);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // Aura once powered
  if (P > 0) {
    // a halo around the suit, clear in the middle so it doesn't tint the face
    const aura = ctx.createRadialGradient(19.6, 8, 0, 19.6, 8, 46);
    aura.addColorStop(0, "rgba(94, 234, 212, 0)");
    aura.addColorStop(0.55, "rgba(94, 234, 212, 0)");
    aura.addColorStop(0.75, `rgba(94, 234, 212, ${0.22 * P})`);
    aura.addColorStop(1, "rgba(94, 234, 212, 0)");
    ctx.fillStyle = aura;
    ctx.fillRect(-30, -40, 100, 95);
  }

  piece(ctx, suit, [0.45, 0.7], [0, 12], () => drawThrusters(ctx, now, P, px));

  // Tea, the mug
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1;
  ctx.fill(HANDLE, "evenodd");
  ctx.stroke(HANDLE);
  const shade = ctx.createLinearGradient(2.5, 0, 36.7, 0);
  shade.addColorStop(0, "#ffffff");
  shade.addColorStop(0.6, "#ffffff");
  shade.addColorStop(1, "#e4e7eb");
  ctx.fillStyle = shade;
  ctx.fill(MUG);
  ctx.stroke(MUG);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.ellipse(19.6, 15.66, 16.76, 4.95, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  drawTea(ctx, now);

  // Suit pieces on the body
  piece(ctx, suit, [0.15, 0.42], [0, 14], () => drawTorso(ctx, now, P, px, pulse));
  piece(ctx, suit, [0.28, 0.52], [14, 0], () => drawMetalHandle(ctx, now, P, px));
  piece(ctx, suit, [0.58, 0.82], [0, -16], () => drawVisor(ctx, now, P, px));

  // Tea's face and hands, on top of the armor
  drawEyes(ctx, now, P, px);
  drawBlush(ctx);
  drawTeabag(ctx, now);
  drawArms(ctx, easeOut((suit - 0.35) / 0.25));
  drawCookie(ctx, now);

  // Helmet
  piece(ctx, suit, [0.45, 0.75], [0, -24], () => drawDome(ctx, now, P, px));
  piece(ctx, suit, [0.32, 0.58], [10, 0], () => drawEarHub(ctx, 1, now, P, px));
  piece(ctx, suit, [0.32, 0.58], [-10, 0], () => drawEarHub(ctx, -1, now, P, px));
  piece(ctx, suit, [0.66, 0.88], [0, -12], () => drawAntenna(ctx, now, P, px));

  // Power-up sparks
  if (suit > 0.8 && suit < 2.2) {
    const t = (suit - 0.8) / 1.4;
    ctx.save();
    ctx.fillStyle = TEAL;
    ctx.shadowColor = TEAL;
    ctx.shadowBlur = 2 * px;
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + i;
      const d = 26 + easeOut(t) * (16 + (i % 5) * 3);
      ctx.globalAlpha = (1 - t) * 0.9;
      ctx.beginPath();
      ctx.arc(19.6 + Math.cos(a) * d, 8 + Math.sin(a) * d * 1.1, 0.4 + (i % 3) * 0.18, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
};
