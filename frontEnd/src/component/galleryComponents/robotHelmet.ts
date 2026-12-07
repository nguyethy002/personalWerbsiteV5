// An original armored robot helmet drawn on a canvas around a tracked face.
// All shapes are in "face units": 1 = the tracked face width, origin at the
// face center (eye line), y pointing down. The suit assembles piece by piece.

export type Face = { x: number; y: number; w: number; roll: number };

type Pt = [number, number];

const TEAL = "#5eead4";
const PINK = "#f9a8d4";

const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeBack = (t: number) => {
  const x = clamp01(t);
  const c = 1.7;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};

// Mirror right-side points onto the left, giving a closed symmetric shape
const sym = (right: Pt[]): Pt[] => [...right, ...right.slice().reverse().map(([x, y]) => [-x, y] as Pt)];
const flip = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [-x, y] as Pt);

const path = (ctx: CanvasRenderingContext2D, pts: Pt[], close = true) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (close) ctx.closePath();
};

// Rounded polygon: corners cut with quadratic curves for a machined look
const softPath = (ctx: CanvasRenderingContext2D, pts: Pt[], r = 0.04) => {
  ctx.beginPath();
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const [px, py] = pts[(i - 1 + n) % n];
    const [cx, cy] = pts[i];
    const [nx, ny] = pts[(i + 1) % n];
    const d1 = Math.hypot(cx - px, cy - py);
    const d2 = Math.hypot(nx - cx, ny - cy);
    const a = Math.min(r, d1 / 2) / d1;
    const b = Math.min(r, d2 / 2) / d2;
    const sx = cx + (px - cx) * a;
    const sy = cy + (py - cy) * a;
    const ex = cx + (nx - cx) * b;
    const ey = cy + (ny - cy) * b;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
    ctx.quadraticCurveTo(cx, cy, ex, ey);
  }
  ctx.closePath();
};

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

const bolt = (ctx: CanvasRenderingContext2D, x: number, y: number, r = 0.022) => {
  const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(1, "#6b7680");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
};

const glowLine = (ctx: CanvasRenderingContext2D, pts: Pt[], power: number, now: number, color = TEAL) => {
  if (power <= 0) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 0.12 * power;
  ctx.lineWidth = 0.016;
  ctx.globalAlpha = 0.35 * power;
  path(ctx, pts, false);
  ctx.stroke();
  // travelling energy pulse
  ctx.globalAlpha = power;
  ctx.setLineDash([0.08, 0.5]);
  ctx.lineDashOffset = -now / 900;
  ctx.lineWidth = 0.022;
  path(ctx, pts, false);
  ctx.stroke();
  ctx.restore();
};

// Each piece flies in from an offset during its own slice of the suit-up
const piece = (
  ctx: CanvasRenderingContext2D,
  suit: number,
  [start, end]: [number, number],
  [dx, dy]: Pt,
  draw: () => void,
  rot = 0
) => {
  const t = clamp01((suit - start) / (end - start));
  if (t <= 0) return;
  const k = 1 - easeBack(t);
  ctx.save();
  ctx.globalAlpha *= easeOut(t * 1.8);
  ctx.translate(dx * k, dy * k);
  ctx.rotate(rot * k);
  draw();
  ctx.restore();
};

// ---- Shapes (right half, mirrored where symmetric) ----
const SHELL: Pt[] = sym([
  [0, -1.12],
  [0.42, -1.06],
  [0.78, -0.82],
  [0.98, -0.42],
  [1.02, 0.02],
  [0.95, 0.42],
  [0.74, 0.8],
  [0.42, 1.0],
]);
const CROWN: Pt[] = sym([
  [0, -1.05],
  [0.36, -1.0],
  [0.68, -0.8],
  [0.86, -0.46],
  [0.84, -0.3],
  [0.56, -0.38],
  [0.2, -0.42],
]);
const CREST: Pt[] = sym([
  [0, -1.16],
  [0.09, -1.1],
  [0.11, -0.72],
  [0.07, -0.44],
]);
const CHEEK_R: Pt[] = [
  [0.6, -0.26],
  [0.9, -0.24],
  [0.98, 0.12],
  [0.88, 0.46],
  [0.62, 0.72],
  [0.44, 0.66],
  [0.5, 0.3],
  [0.7, 0.08],
];
const VISOR: Pt[] = sym([
  [0, -0.36],
  [0.5, -0.33],
  [0.82, -0.26],
  [0.76, -0.02],
  [0.52, 0.1],
  [0.2, 0.16],
  [0, 0.2],
]);
const JAW: Pt[] = sym([
  [0, 0.2],
  [0.24, 0.17],
  [0.5, 0.26],
  [0.56, 0.48],
  [0.38, 0.76],
  [0.14, 0.9],
  [0, 0.92],
]);
const FIN_R: Pt[] = [
  [0.62, -0.78],
  [0.84, -0.98],
  [1.18, -1.28],
  [1.0, -0.86],
  [0.9, -0.6],
];
const PAULDRON_R: Pt[] = [
  [0.58, 1.08],
  [1.05, 0.98],
  [1.6, 1.18],
  [1.9, 1.62],
  [1.95, 2.2],
  [0.9, 2.2],
  [0.62, 1.6],
];
const COLLAR: Pt[] = sym([
  [0, 0.94],
  [0.36, 0.92],
  [0.66, 1.05],
  [0.72, 1.4],
  [0.4, 1.5],
  [0, 1.52],
]);

export const drawHelmet = (ctx: CanvasRenderingContext2D, f: Face, now: number, suit: number) => {
  const s = f.w * 1.05;
  const power = clamp01((suit - 0.82) / 0.18); // lights come on at the end
  const flicker = power < 1 ? (Math.sin(now / 23) > 0.2 ? 1 : 0.4) : 1;
  const P = power * flicker;
  const pulse = 0.5 + 0.5 * Math.sin(now / 420);

  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.rotate(f.roll);
  ctx.scale(s, s);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // Aura behind the suit once powered
  if (P > 0) {
    const aura = ctx.createRadialGradient(0, 0, 0.6, 0, 0.2, 2.2);
    aura.addColorStop(0, `rgba(94, 234, 212, ${0.22 * P})`);
    aura.addColorStop(1, "rgba(94, 234, 212, 0)");
    ctx.fillStyle = aura;
    ctx.fillRect(-2.4, -2, 4.8, 4.6);
  }

  // 1. Shoulders + collar
  piece(ctx, suit, [0, 0.3], [0, 1.2], () => {
    for (const side of [1, -1]) {
      const pts = side > 0 ? PAULDRON_R : flip(PAULDRON_R);
      ctx.fillStyle = pearl(ctx, side * 0.6, 1, side * 1.9, 2.2);
      softPath(ctx, pts, 0.08);
      ctx.fill();
      ctx.strokeStyle = "#3b444c";
      ctx.lineWidth = 0.02;
      ctx.stroke();
      // layered plate edges
      ctx.strokeStyle = "rgba(60, 70, 78, 0.6)";
      ctx.lineWidth = 0.012;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(side * (0.95 + i * 0.12), 1.12 + i * 0.12);
        ctx.quadraticCurveTo(side * (1.5 + i * 0.08), 1.2 + i * 0.16, side * (1.8 + i * 0.03), 1.6 + i * 0.18);
        ctx.stroke();
      }
      glowLine(ctx, [[side * 1.0, 1.06], [side * 1.55, 1.24], [side * 1.82, 1.62]], P, now);
      bolt(ctx, side * 1.2, 1.45, 0.03);
      bolt(ctx, side * 1.55, 1.75, 0.03);
    }
    ctx.fillStyle = graphite(ctx, 0, 0.9, 0, 1.5);
    softPath(ctx, COLLAR, 0.06);
    ctx.fill();
    // collar ribs
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 0.014;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-0.55, 1.08 + i * 0.1);
      ctx.quadraticCurveTo(0, 1.16 + i * 0.1, 0.55, 1.08 + i * 0.1);
      ctx.stroke();
    }
    // chest core light (hexagonal, not round)
    const hex: Pt[] = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return [Math.cos(a) * 0.1, 1.38 + Math.sin(a) * 0.1] as Pt;
    });
    ctx.fillStyle = "#0b1517";
    path(ctx, hex);
    ctx.fill();
    if (P > 0) {
      ctx.save();
      ctx.fillStyle = PINK;
      ctx.shadowColor = PINK;
      ctx.shadowBlur = 0.25 * P;
      ctx.globalAlpha = P * (0.6 + 0.4 * pulse);
      path(ctx, hex.map(([x, y]) => [x * 0.6, 1.38 + (y - 1.38) * 0.6] as Pt));
      ctx.fill();
      ctx.restore();
    }
  });

  // 2. Under-shell (dark layer that frames everything)
  piece(ctx, suit, [0.1, 0.4], [0, -0.4], () => {
    ctx.fillStyle = graphite(ctx, -1, -1, 1, 1);
    softPath(ctx, SHELL, 0.12);
    ctx.fill();
    ctx.strokeStyle = "#0a0d10";
    ctx.lineWidth = 0.025;
    ctx.stroke();
  });

  // 3. Swept fins with blinking tips
  piece(ctx, suit, [0.42, 0.7], [0, -0.6], () => {
    for (const side of [1, -1]) {
      const pts = side > 0 ? FIN_R : flip(FIN_R);
      ctx.fillStyle = pearl(ctx, side * 0.6, -0.6, side * 1.2, -1.3);
      softPath(ctx, pts, 0.03);
      ctx.fill();
      ctx.strokeStyle = "#3b444c";
      ctx.lineWidth = 0.016;
      ctx.stroke();
      glowLine(ctx, [[side * 0.86, -0.66], [side * 1.08, -1.12]], P, now);
      const blink = (Math.sin(now / 260 + side) + 1) / 2;
      ctx.save();
      ctx.fillStyle = PINK;
      ctx.shadowColor = PINK;
      ctx.shadowBlur = 0.2;
      ctx.globalAlpha = 0.35 + 0.65 * blink * Math.max(P, 0.3);
      ctx.beginPath();
      ctx.arc(side * 1.15, -1.25, 0.035, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });

  // 4. Crown plate + crest light strip
  piece(ctx, suit, [0.2, 0.55], [0, -0.9], () => {
    ctx.fillStyle = pearl(ctx, -0.6, -1.1, 0.7, -0.3);
    softPath(ctx, CROWN, 0.08);
    ctx.fill();
    ctx.strokeStyle = "#4a545c";
    ctx.lineWidth = 0.016;
    ctx.stroke();
    // panel seams
    ctx.strokeStyle = "rgba(70, 80, 88, 0.55)";
    ctx.lineWidth = 0.01;
    ctx.beginPath();
    for (const side of [1, -1]) {
      ctx.moveTo(side * 0.2, -1.02);
      ctx.quadraticCurveTo(side * 0.32, -0.7, side * 0.24, -0.43);
      ctx.moveTo(side * 0.5, -0.94);
      ctx.quadraticCurveTo(side * 0.66, -0.66, side * 0.6, -0.38);
    }
    ctx.stroke();
    // forehead vents
    ctx.fillStyle = "rgba(20, 26, 32, 0.7)";
    for (const side of [1, -1]) {
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.translate(side * (0.36 + i * 0.07), -0.62 + i * 0.03);
        ctx.rotate(side * 0.5);
        ctx.fillRect(-0.012, -0.07, 0.024, 0.14);
        ctx.restore();
      }
    }
    bolt(ctx, 0.62, -0.55);
    bolt(ctx, -0.62, -0.55);
    // specular sheen
    ctx.save();
    ctx.globalAlpha *= 0.55;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 0.05;
    ctx.beginPath();
    ctx.arc(-0.1, -0.3, 0.68, Math.PI * 1.18, Math.PI * 1.42);
    ctx.stroke();
    ctx.restore();
  });
  piece(ctx, suit, [0.48, 0.74], [0, -0.7], () => {
    ctx.fillStyle = graphite(ctx, 0, -1.16, 0, -0.44);
    softPath(ctx, CREST, 0.03);
    ctx.fill();
    glowLine(ctx, [[0, -1.1], [0, -0.48]], P, now);
  });

  // 5. Cheek guards with ear hubs
  piece(ctx, suit, [0.25, 0.55], [0.9, 0.1], () => drawCheek(ctx, 1, P, now), 0.4);
  piece(ctx, suit, [0.25, 0.55], [-0.9, 0.1], () => drawCheek(ctx, -1, P, now), -0.4);

  // 6. Jaw plate with breathing grille
  piece(ctx, suit, [0.35, 0.65], [0, 0.8], () => {
    ctx.fillStyle = pearl(ctx, -0.5, 0.2, 0.5, 0.92);
    softPath(ctx, JAW, 0.06);
    ctx.fill();
    ctx.strokeStyle = "#4a545c";
    ctx.lineWidth = 0.016;
    ctx.stroke();
    // grille recess
    const grille: Pt[] = sym([
      [0, 0.36],
      [0.2, 0.36],
      [0.24, 0.5],
      [0.14, 0.7],
      [0, 0.74],
    ]);
    ctx.fillStyle = "#0d1216";
    softPath(ctx, grille, 0.03);
    ctx.fill();
    if (P > 0) {
      ctx.save();
      softPath(ctx, grille, 0.03);
      ctx.clip();
      const g = ctx.createRadialGradient(0, 0.55, 0, 0, 0.55, 0.3);
      g.addColorStop(0, `rgba(94, 234, 212, ${0.85 * P * (0.45 + 0.55 * pulse)})`);
      g.addColorStop(1, "rgba(94, 234, 212, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(-0.3, 0.3, 0.6, 0.5);
      ctx.restore();
    }
    ctx.fillStyle = "#5d6871";
    for (let i = 0; i < 5; i++) {
      const y = 0.41 + i * 0.065;
      const half = 0.21 - Math.abs(i - 1.5) * 0.025 - (i > 2 ? (i - 2) * 0.04 : 0);
      ctx.fillRect(-half, y, half * 2, 0.022);
    }
    // chin seam + bolts
    ctx.strokeStyle = "rgba(70, 80, 88, 0.6)";
    ctx.lineWidth = 0.01;
    ctx.beginPath();
    ctx.moveTo(0, 0.76);
    ctx.lineTo(0, 0.9);
    ctx.stroke();
    bolt(ctx, 0.42, 0.34);
    bolt(ctx, -0.42, 0.34);
  });

  // 7. Visor (drops last)
  piece(ctx, suit, [0.6, 0.85], [0, -0.7], () => {
    // frame
    ctx.fillStyle = "#1b2228";
    softPath(ctx, VISOR.map(([x, y]) => [x * 1.06, y * 1.06 - 0.01] as Pt), 0.05);
    ctx.fill();
    // smoked glass
    const glass = ctx.createLinearGradient(0, -0.36, 0, 0.2);
    glass.addColorStop(0, "#0e2a33");
    glass.addColorStop(0.6, "#061218");
    glass.addColorStop(1, "#020608");
    ctx.fillStyle = glass;
    softPath(ctx, VISOR, 0.05);
    ctx.fill();

    ctx.save();
    softPath(ctx, VISOR, 0.05);
    ctx.clip();
    // hex grid
    if (P > 0) {
      ctx.strokeStyle = `rgba(94, 234, 212, ${0.16 * P})`;
      ctx.lineWidth = 0.006;
      const r = 0.05;
      for (let row = 0; row < 12; row++) {
        for (let col = 0; col < 24; col++) {
          const cx = -0.9 + col * r * 1.5;
          const cy = -0.4 + row * r * 1.732 + (col % 2 ? r * 0.866 : 0);
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (Math.PI / 3) * k;
            const px = cx + Math.cos(a) * r * 0.92;
            const py = cy + Math.sin(a) * r * 0.92;
            k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
      // scrolling readouts on the left side of the visor
      ctx.fillStyle = `rgba(94, 234, 212, ${0.55 * P})`;
      const scroll = (now / 40) % 0.5;
      for (let i = 0; i < 9; i++) {
        const y = -0.3 + ((i * 0.06 + scroll) % 0.5);
        const len = 0.05 + ((i * 37) % 7) * 0.018;
        ctx.fillRect(-0.72, y, len, 0.012);
      }
      // little bar graph on the right
      for (let i = 0; i < 6; i++) {
        const h = 0.04 + 0.1 * Math.abs(Math.sin(now / 300 + i * 1.3));
        ctx.fillRect(0.5 + i * 0.035, -0.08 - h, 0.022, h);
      }
      // eye slits
      for (const side of [1, -1]) {
        const eye: Pt[] = [
          [side * 0.12, -0.16],
          [side * 0.46, -0.2],
          [side * 0.5, -0.12],
          [side * 0.16, -0.06],
        ];
        ctx.save();
        ctx.fillStyle = TEAL;
        ctx.shadowColor = TEAL;
        ctx.shadowBlur = 0.3 * P;
        ctx.globalAlpha = P;
        softPath(ctx, eye, 0.03);
        ctx.fill();
        ctx.fillStyle = "#e6fffb";
        ctx.globalAlpha = P * 0.9;
        softPath(ctx, eye.map(([x, y]) => [x * 0.98, -0.13 + (y + 0.13) * 0.35] as Pt), 0.02);
        ctx.fill();
        ctx.restore();
      }
      // scan sweep
      const sx = Math.sin(now / 700) * 0.7;
      const sweep = ctx.createLinearGradient(sx - 0.15, 0, sx + 0.15, 0);
      sweep.addColorStop(0, "rgba(255,255,255,0)");
      sweep.addColorStop(0.5, `rgba(200, 255, 245, ${0.35 * P})`);
      sweep.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sweep;
      ctx.fillRect(sx - 0.15, -0.4, 0.3, 0.6);
    }
    // glass reflection streak
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    path(ctx, [
      [-0.55, -0.36],
      [-0.35, -0.36],
      [-0.62, 0.2],
      [-0.78, 0.2],
    ]);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    path(ctx, [
      [-0.28, -0.36],
      [-0.2, -0.36],
      [-0.46, 0.2],
      [-0.52, 0.2],
    ]);
    ctx.fill();
    ctx.restore();
    // glowing rim
    ctx.strokeStyle = P > 0 ? `rgba(94, 234, 212, ${0.75 * P})` : "#3b444c";
    ctx.shadowColor = TEAL;
    ctx.shadowBlur = 0.1 * P;
    ctx.lineWidth = 0.014;
    softPath(ctx, VISOR, 0.05);
    ctx.stroke();
    ctx.shadowBlur = 0;
  });

  // 8. Power-up sparks
  if (suit > 0.8 && suit < 2.2) {
    const t = (suit - 0.8) / 1.4;
    ctx.save();
    ctx.fillStyle = TEAL;
    ctx.shadowColor = TEAL;
    ctx.shadowBlur = 0.12;
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + i;
      const d = 0.9 + easeOut(t) * (0.8 + (i % 5) * 0.15);
      ctx.globalAlpha = (1 - t) * 0.9;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * d, Math.sin(a) * d * 0.9, 0.018 + (i % 3) * 0.008, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
};

const drawCheek = (ctx: CanvasRenderingContext2D, side: 1 | -1, P: number, now: number) => {
  const pts = side > 0 ? CHEEK_R : flip(CHEEK_R);
  ctx.fillStyle = pearl(ctx, side * 0.45, -0.25, side * 1, 0.7);
  softPath(ctx, pts, 0.06);
  ctx.fill();
  ctx.strokeStyle = "#4a545c";
  ctx.lineWidth = 0.016;
  ctx.stroke();
  // inner graphite panel
  const inner: Pt[] = [
    [side * 0.62, 0.18],
    [side * 0.84, 0.22],
    [side * 0.78, 0.44],
    [side * 0.6, 0.6],
    [side * 0.54, 0.4],
  ];
  ctx.fillStyle = graphite(ctx, side * 0.5, 0.2, side * 0.85, 0.6);
  softPath(ctx, inner, 0.03);
  ctx.fill();
  // slanted vents
  ctx.fillStyle = "#0d1216";
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(side * (0.64 + i * 0.05), 0.3 + i * 0.07);
    ctx.rotate(side * -0.6);
    ctx.fillRect(-0.06, -0.01, 0.12, 0.02);
    ctx.restore();
  }
  glowLine(ctx, [[side * 0.92, -0.18], [side * 0.97, 0.12], [side * 0.86, 0.45], [side * 0.64, 0.68]], P, now);
  bolt(ctx, side * 0.86, -0.16);
  bolt(ctx, side * 0.5, 0.62);

  // Ear hub with a spinning segmented ring
  const hx = side * 1.0;
  const hy = -0.02;
  ctx.fillStyle = graphite(ctx, hx - 0.2, hy - 0.2, hx + 0.2, hy + 0.2);
  ctx.beginPath();
  ctx.arc(hx, hy, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8e9aa1";
  ctx.lineWidth = 0.02;
  ctx.stroke();
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate((now / 900) * side);
  ctx.strokeStyle = P > 0 ? TEAL : "#4b5560";
  ctx.shadowColor = TEAL;
  ctx.shadowBlur = 0.12 * P;
  ctx.lineWidth = 0.028;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, 0.13, (i * Math.PI) / 3, (i * Math.PI) / 3 + 0.7);
    ctx.stroke();
  }
  ctx.restore();
  const core = ctx.createRadialGradient(hx, hy, 0, hx, hy, 0.07);
  core.addColorStop(0, P > 0 ? "#ffffff" : "#9aa4ab");
  core.addColorStop(1, P > 0 ? TEAL : "#4b5560");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(hx, hy, 0.065, 0, Math.PI * 2);
  ctx.fill();
};
