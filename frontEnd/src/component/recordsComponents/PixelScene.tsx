import { RefObject, useEffect, useRef } from "react";
import { useSongClock } from "./useSongClock";

// Little pixel-art films, one per song. Each film is a list of scenes that
// share the song's length, and every frame is drawn from the song's own time,
// so the story moves, pauses and skips together with the music.
// Drawn on a 160x90 canvas and scaled up with hard edges.
const W = 160;
const H = 90;
const FPS = 12;

type Ctx = CanvasRenderingContext2D;
type Scene = (c: Ctx, f: number, q: number) => void; // f: frame of the song, q: 0 to 1 through this scene

const box = (c: Ctx, color: string, x: number, y: number, w: number, h: number) => {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), w, h);
};

// Draws rows of text as pixels: any key in the palette is a pixel.
const sprite = (c: Ctx, rows: string[], palette: Record<string, string>, x: number, y: number, size = 1) =>
  rows.forEach((row, j) =>
    [...row].forEach((ch, i) => {
      if (palette[ch]) box(c, palette[ch], Math.round(x) + i * size, Math.round(y) + j * size, size, size);
    }),
  );

const bands = (c: Ctx, colors: string[], height: number) => {
  const h = Math.ceil(height / colors.length);
  colors.forEach((color, i) => box(c, color, 0, i * h, W, h));
};

const HEART = [".#.#.", "#####", "#####", ".###.", "..#.."];
const heart = (c: Ctx, color: string, x: number, y: number, size = 1) => sprite(c, HEART, { "#": color }, x, y, size);

const mix = (a: number, b: number, q: number) => a + (b - a) * Math.min(1, Math.max(0, q));
const loop = (n: number, size: number) => ((n % size) + size) % size;
const stars = (c: Ctx, f: number, low = 40) => {
  for (let i = 0; i < 26; i++)
    if ((f + i * 5) % 30 > 4) box(c, "#fffaf0", (i * 47) % W, (i * 13) % low, 1, 1);
};
const sparkle = (c: Ctx, x: number, y: number, on: boolean) => {
  box(c, "#fffaf0", x, y, 1, 1);
  if (on) {
    box(c, "#fffaf0", x - 1, y, 3, 1);
    box(c, "#fffaf0", x, y - 1, 1, 3);
  }
};
const GEM = [".###.", "#o###", ".###.", "..#.."];
const gem = (c: Ctx, x: number, y: number, size = 1) =>
  sprite(c, GEM, { "#": "#9be7f5", o: "#ffffff" }, x, y, size);

// People: x, y is the top left of the head, feet are 41 pixels below.
type Pose = { arms?: "down" | "up" | "out" | "wave"; walk?: boolean; sit?: boolean; talk?: boolean; blush?: boolean; hearts?: boolean };
type Look = { hair: string; top: string; legs: string; long: boolean };
const person = (c: Ctx, look: Look, x: number, y: number, f: number, pose: Pose = {}) => {
  const step = pose.walk ? (f % 6 < 3 ? 2 : -2) : 0;
  if (look.long) box(c, look.hair, x - 1, y + 2, 16, 19);
  // legs
  const long = pose.sit ? 9 : 12;
  box(c, look.legs, x + 2 + step, y + 29, 4, long);
  box(c, look.legs, x + 8 - step, y + 29, 4, long);
  // body and head
  box(c, look.top, x, y + 14, 14, 16);
  box(c, "#ffd8bf", x + 1, y + 3, 12, 11);
  box(c, look.hair, x, y, 14, 5);
  box(c, look.hair, x, y + 4, 2, 4);
  if (look.long) box(c, look.hair, x + 12, y + 4, 2, 4);
  // face
  if (pose.hearts) {
    heart(c, "#ef5f7d", x + 2, y + 6);
    heart(c, "#ef5f7d", x + 8, y + 6);
  } else {
    const blink = (f + (look.long ? 17 : 0)) % 40 < 2;
    box(c, "#2e1c15", x + 4, y + (blink ? 8 : 7), 1, blink ? 1 : 2);
    box(c, "#2e1c15", x + 9, y + (blink ? 8 : 7), 1, blink ? 1 : 2);
  }
  if (pose.blush) {
    box(c, "#ff8f8f", x + 2, y + 10, 2, 1);
    box(c, "#ff8f8f", x + 10, y + 10, 2, 1);
  }
  if (pose.talk) box(c, "#a5322c", x + 5, y + 11, 4, f % 4 < 2 ? 2 : 1);
  else {
    box(c, "#a5322c", x + 5, y + 11, 1, 1);
    box(c, "#a5322c", x + 6, y + 12, 2, 1);
    box(c, "#a5322c", x + 8, y + 11, 1, 1);
  }
  // arms
  const arm = (ax: number, up: boolean) => {
    box(c, look.top, ax, y + (up ? 8 : 15), 4, 9);
    box(c, "#ffd8bf", ax, y + (up ? 5 : 24), 4, 3);
  };
  const wave = f % 6 < 3;
  if (pose.arms === "out") {
    box(c, look.top, x - 7, y + 16, 28, 4);
    box(c, "#ffd8bf", x - 10, y + 16, 3, 4);
    box(c, "#ffd8bf", x + 21, y + 16, 3, 4);
  } else {
    arm(x - 4, pose.arms === "up" || (pose.arms === "wave" && wave));
    arm(x + 14, pose.arms === "up" || (pose.arms === "wave" && !wave));
  }
};
const TALKER: Look = { hair: "#2e1c15", top: "#3f6b9a", legs: "#34435e", long: false };
const QUIET: Look = { hair: "#2e1c15", top: "#f7efe0", legs: "#8a6a9a", long: true };
const BOY: Look = { hair: "#3a2a4a", top: "#3f6b9a", legs: "#34435e", long: false };
const GIRL: Look = { hair: "#2e1c15", top: "#ef5f7d", legs: "#ffd8bf", long: true };

const chatter = (c: Ctx, x: number, y: number, f: number, rows = 3) => {
  box(c, "#fffaf0", x, y + 2, 48, rows * 5 + 3);
  box(c, "#fffaf0", x + 2, y, 44, rows * 5 + 7);
  box(c, "#fffaf0", x + 26, y + rows * 5 + 7, 4, 3);
  const inks = ["#e2463a", "#3f8fbf", "#5f9654", "#f5b041"];
  const said = Math.min(f % (rows * 10 + 14), rows * 10);
  for (let i = 0; i < said; i++)
    box(c, inks[Math.floor(i / 10) % 4], x + 4 + (i % 10) * 4, y + 4 + Math.floor(i / 10) * 5 + (i % 2), 3, 2);
};
const smallBubble = (c: Ctx, x: number, y: number) => {
  box(c, "#fffaf0", x, y, 24, 11);
  box(c, "#fffaf0", x + 8, y + 11, 3, 3);
};
const seat = (c: Ctx) => {
  box(c, "#8a5a46", 34, 58, 92, 3);
  box(c, "#8a5a46", 34, 64, 92, 3);
  box(c, "#6b3f30", 34, 72, 92, 4);
  [40, 116].forEach((x) => box(c, "#6b3f30", x, 58, 3, 25));
};

// ---- "Người im lặng gặp người hay nói" ----
// 1: strangers on a bench. One can't stop talking, the other says "...".
const strangers: Scene = (c, f, q) => {
  bands(c, ["#f08fa6", "#f7a8b0", "#fbb9a8", "#ffcaa4", "#ffdcae", "#ffe8c0"], 66);
  const sun = mix(28, 46, q);
  box(c, "#fff1d6", 70, sun, 20, 28);
  box(c, "#fff1d6", 66, sun + 4, 28, 20);
  box(c, "#d9828a", 0, 60, W, 10);
  box(c, "#b9626f", 0, 68, W, 22);
  seat(c);
  // the talkative one scoots a little closer all the way through
  const x = Math.round(mix(44, 74, q));
  person(c, TALKER, x, 43 - (f % 4 < 2 ? 0 : 1), f, { sit: true, talk: true, arms: "wave" });
  person(c, QUIET, 101, 43, f, { sit: true, blush: q > 0.5 });
  chatter(c, x - 30, 6, f, 4);
  smallBubble(c, 112, 24);
  for (let i = 0; i < Math.floor(f / 6) % 4; i++) box(c, "#2e1c15", 117 + i * 6, 29, 2, 2);
};

// 2: walking home together past the street lights, still talking
const walkHome: Scene = (c, f, q) => {
  bands(c, ["#3a3f73", "#514f88", "#75619a", "#a077a4", "#d190a4"], 74);
  stars(c, f, 30);
  for (let i = 0; i < 7; i++) {
    const x = loop(i * 30 - f * 0.5, 210) - 30;
    const h = 24 + ((i * 11) % 18);
    box(c, "#4a4377", x, 74 - h, 27, h);
    for (let k = 0; k < 6; k++) if ((i + k) % 3) box(c, "#ffe3a8", x + 5 + (k % 3) * 7, 79 - h + Math.floor(k / 3) * 7, 3, 3);
  }
  box(c, "#2f2b52", 0, 74, W, 16);
  for (let i = 0; i < 3; i++) {
    const x = loop(i * 70 - f * 2, 210) - 25;
    box(c, "#221e3d", x, 28, 2, 47);
    box(c, "#221e3d", x, 28, 9, 2);
    box(c, "#ffe9a8", x + 6, 30, 5, 3);
    box(c, "#4b4573", x - 2, 76, 22, 3);
  }
  const hop = f % 6 < 3 ? 0 : -1;
  person(c, TALKER, 52, 38 + hop, f, { walk: true, talk: true, arms: "wave" });
  person(c, QUIET, mix(98, 80, q), 38 - hop, f + 3, { walk: true, blush: true });
  chatter(c, 24, 8, f, 3);
  if (q > 0.45) {
    smallBubble(c, 92, 20);
    heart(c, "#ef5f7d", 101, 23);
  }
};

// 3: sinking deeper and deeper into that smile
const sinking: Scene = (c, f, q) => {
  bands(c, ["#ffc2d1", "#ffb0c4", "#ff9fb8", "#ff8fab"], 90);
  // the quiet one's face fills the sky, and the smile grows
  box(c, "#2e1c15", 28, 0, 104, 70);
  box(c, "#ffd8bf", 38, 6, 84, 84);
  box(c, "#2e1c15", 38, 0, 84, 12);
  const happy = f % 50 < 5 || q > 0.6;
  [54, 98].forEach((x) => {
    if (happy) {
      box(c, "#2e1c15", x, 26, 8, 2);
      box(c, "#2e1c15", x - 2, 28, 3, 2);
      box(c, "#2e1c15", x + 7, 28, 3, 2);
    } else box(c, "#2e1c15", x + 1, 22, 6, 9);
  });
  box(c, "#ff9f9f", 44, 35, 12, 4);
  box(c, "#ff9f9f", 104, 35, 12, 4);
  const wide = Math.round(mix(14, 30, q));
  for (let i = -wide; i <= wide; i++) {
    const dip = Math.round((1 - (i * i) / (wide * wide)) * mix(6, 17, q));
    box(c, "#a5322c", 80 + i, 43, 1, dip + 2);
  }
  // the talkative one goes under, in soft pink waves
  person(c, TALKER, 73, mix(38, 66, q) + Math.sin(f / 6) * 1.5, f, { arms: "up", talk: q < 0.5, blush: true, hearts: q > 0.5 });
  for (let x = 0; x < W; x += 4) {
    const top = 72 + Math.round(Math.sin(x / 11 + f / 7) * 3);
    box(c, "#ef5f7d", x, top, 4, H - top);
    box(c, "#ffc2d1", x, top, 4, 1);
    const front = 82 + Math.round(Math.sin(x / 9 - f / 6) * 2);
    box(c, "#d94a69", x, front, 4, H - front);
  }
  for (let i = 0; i < 6; i++) heart(c, "#fff1d6", (i * 29 + 8) % W, 88 - loop(f * 0.7 + i * 15, 90), 1);
};

// 4: rain, one umbrella, and for once the talkative one has nothing to say
const umbrella: Scene = (c, f, q) => {
  bands(c, ["#46587f", "#58709a", "#7189b0", "#93a5c4"], 74);
  box(c, "#3b4a6b", 0, 74, W, 16);
  for (let i = 0; i < 45; i++) {
    const y = loop(i * 23 + f * 5, 96) - 4;
    const x = (i * 37) % W;
    if (x < 44 || x > 118 || y < 16) box(c, "#cfe0f5", x, y, 1, 4);
  }
  for (let i = 0; i < 7; i++) box(c, "#7189b0", (i * 31 + 5) % W, 78 + ((i * 5) % 9), (f + i * 3) % 9, 1);
  person(c, TALKER, 60, 38, f, { blush: true });
  person(c, QUIET, mix(92, 82, q * 2), 38, f, { blush: true });
  box(c, "#f7efe0", 79, 14, 1, 38);
  [[70, 8, 20], [58, 11, 44], [50, 14, 60], [46, 18, 68]].forEach(([x, y, w]) => box(c, "#e2463a", x, y, w, 4));
  for (let i = 0; i < 5; i++) box(c, "#b9322a", 48 + i * 15, 21, 6, 1);
  if (q > 0.35) heart(c, "#ffc2d1", 74, 30 - Math.round(Math.sin(f / 5) * 2), 2);
};

// 5: the same bench under the stars. Now the quiet one does the talking.
const swapped: Scene = (c, f, q) => {
  bands(c, ["#2b2c5c", "#3b3a70", "#554a86", "#7a609c"], 66);
  stars(c, f, 58);
  box(c, "#fff1d6", 132, 8, 14, 14);
  box(c, "#fff1d6", 130, 10, 18, 10);
  box(c, "#40386b", 0, 60, W, 10);
  box(c, "#332d59", 0, 68, W, 22);
  seat(c);
  person(c, TALKER, 64, 43, f, { sit: true, blush: true, hearts: f % 60 > 40 });
  person(c, QUIET, 82, 43 - (f % 4 < 2 ? 0 : 1), f, { sit: true, talk: true, blush: true, arms: q < 0.6 ? "wave" : "down" });
  if (q < 0.6) {
    chatter(c, 72, 8, f, 3);
    smallBubble(c, 40, 24);
    heart(c, "#ef5f7d", 49, 27);
  } else heart(c, "#ef5f7d", 68, 8 + Math.round(Math.sin(f / 5) * 2), 5);
};

// ---- "ghệ iu dấu của em ơi" ----
const parked = (c: Ctx, x: number, y: number) => {
  box(c, "#fff1d6", x, y + 10, 30, 10);
  box(c, "#fff1d6", x + 26, y + 18, 16, 4);
  box(c, "#fff1d6", x + 39, y, 5, 21);
  box(c, "#7a4a3a", x + 2, y + 8, 26, 3);
  box(c, "#2e1c15", x + 34, y - 2, 10, 2);
  box(c, "#ffd76a", x + 44, y + 3, 3, 4);
  [x + 4, x + 37].forEach((w) => {
    box(c, "#1f1626", w + 1, y + 19, 9, 11);
    box(c, "#1f1626", w, y + 20, 11, 9);
    box(c, "#e8dff2", w + 4, y + 23, 3, 3);
  });
};

// 1: small and cute, getting ready in front of the mirror
const mirror: Scene = (c, f, q) => {
  box(c, "#f3c6dc", 0, 0, W, 70);
  for (let i = 0; i < 10; i++) box(c, "#eeb6d1", i * 16, 0, 7, 70);
  box(c, "#b9a7d6", 0, 70, W, 20);
  box(c, "#a48fc8", 30, 78, 100, 7);
  // window: a scooter light is waiting outside
  box(c, "#fffaf0", 8, 10, 32, 30);
  box(c, "#6f5ca6", 10, 12, 28, 26);
  if (q > 0.5 && f % 10 < 6) box(c, "#ffe9a8", 20, 31, 9, 4);
  box(c, "#fffaf0", 23, 12, 2, 26);
  // mirror with the reflection
  box(c, "#f5c469", 94, 8, 36, 66);
  box(c, "#dcd0f0", 97, 11, 30, 60);
  const arms = (["down", "wave", "up", "out"] as const)[Math.floor(f / 18) % 4];
  const hop = f % 6 < 3 ? 0 : -1;
  c.save();
  c.beginPath();
  c.rect(97, 11, 30, 60);
  c.clip();
  person(c, { ...GIRL, top: "#f48aa2" }, 105, 27 + hop, f, { arms, blush: true });
  c.restore();
  person(c, GIRL, 60, 37 + hop, f, { arms, blush: true });
  heart(c, "#fff1d6", 64, 34 + hop, 1);
  for (let i = 0; i < 6; i++) sparkle(c, 50 + ((i * 31) % 84), 12 + ((i * 17) % 50), (f + i * 4) % 12 < 6);
};

// 2: the two of them riding through a lavender city
const ride: Scene = (c, f) => {
  bands(c, ["#6f5ca6", "#806cb6", "#977fc6", "#b094d4", "#cba6dc", "#eab2d0"], 72);
  for (let i = 0; i < 22; i++)
    if ((f + i * 5) % 30 > 4) box(c, "#fffaf0", (i * 47) % W, (i * 13) % 34, 1, 1);
  heart(c, "#fff1d6", 124, 8, 4);

  // two rows of buildings sliding by at different speeds
  const row = (color: string, lit: string, speed: number, wide: number, low: number) => {
    const count = 10;
    for (let i = 0; i < count; i++) {
      const span = count * wide;
      const x = ((((i * wide - f * speed) % span) + span) % span) - wide;
      const h = low + ((i * 11) % 19);
      box(c, color, x, 72 - h, wide - 2, h);
      for (let k = 0; k < 6; k++)
        if ((i * 3 + k) % 4) box(c, lit, x + 4 + (k % 3) * 6, 76 - h + Math.floor(k / 3) * 6, 2, 3);
    }
  };
  row("#8c74bb", "#c9a9dc", 0.4, 24, 20);
  row("#65519a", "#ffe3a8", 1, 28, 10);

  // road
  box(c, "#3f3266", 0, 72, W, 18);
  box(c, "#8f7cc0", 0, 72, W, 1);
  for (let i = 0; i < 6; i++) box(c, "#fffaf0", ((((i * 32 - f * 4) % 192) + 192) % 192) - 20, 84, 16, 1);

  // heart exhaust
  const puffs = ["#ef5f7d", "#ff8fab", "#ffc2d1"];
  for (let i = 0; i < 4; i++) {
    const age = (f + i * 9) % 36;
    heart(c, puffs[i % 3], 50 - age * 1.5, 65 - age * 0.8 + Math.sin(age / 3) * 2, age > 16 ? 2 : 1);
  }

  const y = f % 6 < 3 ? 0 : -1; // the road is a little bumpy
  // scooter
  box(c, "#fff1d6", 58, 60 + y, 30, 10);
  box(c, "#fff1d6", 84, 68 + y, 16, 4);
  box(c, "#fff1d6", 97, 50 + y, 5, 21);
  box(c, "#7a4a3a", 60, 58 + y, 26, 3);
  box(c, "#2e1c15", 92, 48 + y, 10, 2);
  box(c, "#ffd76a", 102, 53 + y, 3, 4);
  if (f % 8 < 6) box(c, "#ffe9a8", 106, 54 + y, 10, 2);
  [62, 96].forEach((x) => {
    box(c, "#1f1626", x + 1, 69, 9, 11);
    box(c, "#1f1626", x, 70, 11, 9);
    box(c, "#e8dff2", x + 4, 73, 3, 3);
    // one spoke, turning
    const [sx, sy] = [[5, 71], [8, 74], [5, 77], [2, 74]][f % 4];
    box(c, "#8f7cc0", x + sx, sy, 1, 1);
  });

  // the driver
  box(c, "#3f6b9a", 77, 42 + y, 11, 17);
  box(c, "#3f6b9a", 86, 45 + y, 8, 4);
  box(c, "#34435e", 80, 57 + y, 12, 4);
  box(c, "#34435e", 89, 59 + y, 4, 10);
  box(c, "#ffd8bf", 78, 30 + y, 11, 11);
  box(c, "#fffaf0", 77, 26 + y, 13, 7);
  box(c, "#2e1c15", 86, 35 + y, 1, 2);
  box(c, "#a5322c", 85, 39 + y, 3, 1);

  // the sweetheart holding on, ponytail flying
  const flap = f % 4 < 2 ? 0 : 1;
  box(c, "#2e1c15", 54, 36 + y + flap, 8, 3);
  box(c, "#2e1c15", 50, 38 + y - flap, 6, 3);
  box(c, "#ef5f7d", 62, 43 + y, 11, 16);
  box(c, "#ffd8bf", 66, 58 + y, 9, 3);
  box(c, "#ffd8bf", 73, 60 + y, 3, 9);
  box(c, "#d94a69", 69, 48 + y, 14, 3);
  box(c, "#ffd8bf", 62, 31 + y, 11, 11);
  box(c, "#ff8fab", 61, 27 + y, 13, 7);
  if (f % 36 < 2) box(c, "#2e1c15", 69, 37 + y, 2, 1);
  else box(c, "#2e1c15", 70, 36 + y, 1, 2);
  box(c, "#ff8f8f", 71, 39 + y, 2, 1);
};

// 3: compliments, one after another, until she's floating
const compliments: Scene = (c, f, q) => {
  bands(c, ["#8f7cc0", "#a98fd0", "#c9a9dc", "#eab2d0", "#f7b7c8"], 74);
  stars(c, f, 30);
  box(c, "#5e4c86", 0, 74, W, 16);
  // a food cart with a warm light
  box(c, "#e2463a", 112, 32, 42, 6);
  for (let i = 0; i < 4; i++) box(c, "#fffaf0", 116 + i * 10, 32, 5, 6);
  box(c, "#7a4a3a", 114, 38, 2, 20);
  box(c, "#7a4a3a", 150, 38, 2, 20);
  box(c, "#f5c469", 112, 56, 42, 18);
  box(c, "#ffe9a8", 131, 40, 5, 4);
  for (let i = 0; i < 3; i++) box(c, "#fffaf0", 122 + i * 9 + ((f >> 2) % 2), 52 - loop(f * 0.4 + i * 5, 14), 2, 2);
  person(c, BOY, 24, 34, f, { talk: true, arms: "wave" });
  person(c, GIRL, 78, mix(34, 22, q) + Math.sin(f / 5) * 2, f, { arms: "out", blush: true });
  for (let i = 0; i < 4; i++) {
    const t = loop(f + i * 10, 40) / 40;
    heart(c, ["#ef5f7d", "#fff1d6", "#ff8fab"][i % 3], mix(42, 74, t), 34 - Math.sin(t * Math.PI) * 18, t > 0.5 ? 2 : 1);
  }
};

// 4: riding while it rains diamonds
const diamonds: Scene = (c, f, q) => {
  ride(c, f, q);
  const many = Math.round(mix(6, 24, q * 1.5));
  for (let i = 0; i < many; i++) {
    const y = loop(i * 29 + f * (1.5 + (i % 3) * 0.5), 100) - 10;
    gem(c, loop(i * 43 - f, W + 10) - 10, y, i % 5 === 0 ? 2 : 1);
    if (i % 4 === 0) sparkle(c, (i * 53 + 11) % W, (i * 19) % 60, (f + i) % 8 < 4);
  }
};

// 5: sunrise by the sea, scooter parked, a heart for a sun
const sunrise: Scene = (c, f, q) => {
  bands(c, ["#a58bd0", "#cba6dc", "#f0b0cc", "#ffc4b8", "#ffdcae"], 58);
  heart(c, "#fff1d6", 59, mix(44, 8, q), 8);
  box(c, "#8f9fd6", 0, 54, W, 20);
  for (let i = 0; i < 16; i++) box(c, i % 3 ? "#b9c4ec" : "#fff1d6", loop(i * 27 + f * 0.4, W), 56 + ((i * 5) % 16), 7, 1);
  box(c, "#f3d3a8", 0, 72, W, 18);
  box(c, "#fffaf0", 0, 71 + Math.round(Math.sin(f / 8)), W, 2);
  parked(c, 8, 52);
  person(c, BOY, 78, 42, f, { blush: true });
  person(c, GIRL, mix(104, 94, q * 2), 42, f, { blush: true, arms: q < 0.4 ? "up" : "down" });
  if (q > 0.45) heart(c, "#ef5f7d", 88, 28 - Math.round(Math.abs(Math.sin(f / 5)) * 4), 2);
};

// ---- "Simp Gái 808" ----
const SIMP: Look = { hair: "#2e1c15", top: "#ffd76a", legs: "#34435e", long: false };
const CRUSH: Look = { hair: "#5a3226", top: "#5fb3a4", legs: "#f7efe0", long: true };
const EYE = "#2e1c15";

// one big cartoon eye; look moves the pupil down, shut closes the lid
const bigEye = (c: Ctx, x: number, y: number, look: number, shut: boolean, love: boolean) => {
  if (shut) return box(c, EYE, x, y + 14, 46, 3);
  box(c, "#fffaf0", x + 4, y + 4, 38, 24);
  box(c, "#fffaf0", x, y + 9, 46, 14);
  box(c, EYE, x + 4, y + 1, 38, 4);
  box(c, EYE, x, y + 5, 5, 4);
  box(c, EYE, x + 41, y + 5, 5, 4);
  [2, 12, 22, 32, 42].forEach((l, i) => box(c, EYE, x + l, y - (i % 4 ? 5 : 1), 2, 6));
  box(c, "#7a4a3a", x + 14, y + 6 + look, 18, 18);
  box(c, EYE, x + 18, y + 10 + look, 10, 10);
  if (love) heart(c, "#ff8fab", x + 18, y + 10 + look, 2);
  else box(c, "#fffaf0", x + 25, y + 9 + look, 4, 4);
};

// 1: he tries to look at his shoes. His eyes drift back up, every time.
const lookDown: Scene = (c, f, q) => {
  bands(c, ["#7fc4b8", "#95d0c4", "#aadcd0", "#c4e8dc"], 74);
  box(c, "#e8d3a8", 0, 74, W, 16);
  for (let i = 0; i < 8; i++) box(c, "#d8bf90", i * 22 + 4, 80, 12, 1);
  person(c, CRUSH, 110, 37, f, { blush: q > 0.5 });
  person(c, SIMP, 36, 37, f, { blush: true });
  // redraw his eyes to follow the dotted line of his gaze
  const t = loop(f, 48);
  const up = t < 14 ? 0 : t < 26 ? (t - 14) / 12 : 1;
  box(c, "#ffd8bf", 39, 43, 8, 4);
  box(c, EYE, 41, 45 - up * 2, 1, 2);
  box(c, EYE, 46, 45 - up * 2, 1, 2);
  const end = mix(80, 45, up);
  for (let i = 1; i < 9; i++)
    if ((i + (f >> 1)) % 3) box(c, "#ef5f7d", mix(52, up > 0.9 ? 107 : 80, i / 9), mix(45, end, i / 9), 2, 1);
  if (up === 1) heart(c, "#ef5f7d", 40, 26 - (f % 6 < 3 ? 0 : 1), 2);
  else {
    box(c, "#fffaf0", 40, 22, 9, 11);
    box(c, "#e2463a", 43, 24, 3, 5);
    box(c, "#e2463a", 43, 30, 3, 2);
  }
};

// 2: nothing left in the world but her eyes
const herEyes: Scene = (c, f, q) => {
  bands(c, ["#3f8f86", "#5fb3a4", "#7fc4b8", "#a5dacd"], 90);
  const shut = f % 44 < 3;
  const look = Math.round(mix(0, 5, q * 1.5));
  bigEye(c, 22, 14, look, shut, q > 0.5);
  bigEye(c, 92, 14, look, shut, q > 0.5);
  person(c, SIMP, 73, mix(56, 44, q) + Math.sin(f / 6) * 2, f, { hearts: q > 0.5, blush: true, arms: q > 0.5 ? "out" : "down" });
  for (let i = 0; i < 8; i++) heart(c, "#fffaf0", (i * 23 + 6) % W, 88 - loop(f * 0.8 + i * 13, 96));
};

// 3: his heart is an 808, and it's loud
const heart808: Scene = (c, f, q) => {
  bands(c, ["#231a33", "#33244a", "#472f60"], 74);
  box(c, "#1a1326", 0, 74, W, 16);
  const thump = f % 6 < 2;
  [6, 120].forEach((x) => {
    box(c, "#0f0b17", x, 20, 34, 56);
    [[30, 7], [54, 11]].forEach(([y, r]) => {
      const big = r + (thump ? 2 : 0);
      box(c, "#5fb3a4", x + 17 - big, y + 4 - big, big * 2, big * 2);
      box(c, "#2e1c15", x + 17 - r + 4, y + 8 - r, r * 2 - 8, r * 2 - 8);
    });
  });
  // sixteen drum pads, lighting up one by one
  box(c, "#e8dff2", 46, 72, 68, 14);
  for (let i = 0; i < 16; i++) {
    const on = i === Math.floor(f / 2) % 16;
    box(c, on ? "#fffaf0" : ["#e2463a", "#f58a3c", "#ffd76a", "#cfc4dc"][i >> 2], 49 + (i % 16) * 4, on ? 75 : 76, 3, 6);
  }
  heart(c, "#ef5f7d", thump ? 68 : 70, thump ? 3 : 5, thump ? 5 : 4);
  person(c, SIMP, 73, 31 - (thump ? 2 : 0), f, { arms: f % 24 < 12 ? "wave" : "up", hearts: q > 0.5 });
};

// 4: carrying everything for her. The pile only grows.
const carrying: Scene = (c, f, q) => {
  bands(c, ["#ffd9a8", "#ffe3b8", "#ffeccb"], 74);
  for (let i = 0; i < 6; i++) {
    const x = loop(i * 40 - f, 240) - 40;
    box(c, ["#ef8f8f", "#7fc4b8", "#b9a7d6"][i % 3], x, 26, 36, 48);
    box(c, "#fffaf0", x + 4, 44, 16, 16);
    box(c, "#7a4a3a", x + 24, 48, 8, 26);
    for (let k = 0; k < 6; k++) box(c, k % 2 ? "#fffaf0" : "#e2463a", x + k * 6, 34, 6, 5);
  }
  box(c, "#c9a98a", 0, 74, W, 16);
  const hop = f % 6 < 3 ? 0 : -1;
  person(c, CRUSH, 108, 37 + hop, f, { walk: true, arms: "wave" });
  person(c, SIMP, 48, 37 - hop, f + 3, { walk: true, blush: true });
  const many = 1 + Math.floor(mix(0, 5, q * 1.2));
  for (let i = 0; i < many; i++) {
    const sway = Math.round(Math.sin(f / 4) * i * 0.6);
    const y = 57 - i * 9 - hop;
    box(c, ["#ef5f7d", "#5fb3a4", "#8f7cc0", "#e2463a"][i % 4], 60 + sway, y, 18, 9);
    box(c, "#ffd76a", 68 + sway, y, 2, 9);
    box(c, "#ffd76a", 60 + sway, y + 4, 18, 1);
  }
};

// 5: this time she looks back
const eyeToEye: Scene = (c, f, q) => {
  bands(c, ["#2f5f73", "#4a8590", "#78aea6", "#f0c4a8", "#ffdcae"], 74);
  stars(c, f, 28);
  box(c, "#3b5a56", 0, 74, W, 16);
  person(c, SIMP, mix(38, 58, q * 1.6), 37, f, { blush: true, hearts: q > 0.6 });
  person(c, CRUSH, mix(108, 88, q * 1.6), 37, f, { blush: true, hearts: q > 0.75 });
  if (q > 0.6) heart(c, "#ef5f7d", 68, 6 - (f % 8 < 3 ? 1 : 0), 5);
  else {
    const x = mix(54, 100, loop(f, 30) / 30);
    heart(c, "#ff8fab", x, 34 - Math.sin(((x - 54) / 46) * Math.PI) * 14, 2);
  }
};

// Any song without its own film gets dancing bars and a heart.
const bars: Scene = (c, f) => {
  box(c, "#1f1626", 0, 0, W, H);
  for (let i = 0; i < 16; i++) {
    const h = 10 + Math.round(Math.abs(Math.sin(f / 4 + i * 1.7)) * 34);
    box(c, ["#ef5f7d", "#f5c469", "#8f7cc0"][i % 3], 8 + i * 9, 84 - h, 7, h);
  }
  heart(c, "#fff1d6", 72, f % 8 < 4 ? 10 : 8, 3);
};

const FILMS: Partial<Record<string, Scene[]>> = {
  "nguoi-im-lang": [strangers, walkHome, sinking, umbrella, swapped],
  "ghe-iu-dau": [mirror, ride, compliments, diamonds, sunrise],
  "simp-gai-808": [lookDown, herEyes, heart808, carrying, eyeToEye],
};

const drawFilm = (c: Ctx, film: Scene[], time: number, duration: number, still: boolean) => {
  const each = duration / film.length;
  const n = Math.min(film.length - 1, Math.floor(time / each));
  const into = time - n * each;
  film[n](c, still ? 60 : Math.floor(time * FPS), still ? 0.7 : into / each);
  // big pixels close over the end of a scene and open on the next one
  if (still) return;
  const left = each - into;
  const cover = Math.max(n > 0 ? 1 - into / 0.6 : 0, n < film.length - 1 ? 1 - left / 0.6 : 0);
  if (cover > 0)
    for (let i = 0; i < 144; i++)
      if (((i * 89) % 144) / 144 < cover) box(c, "#2a1f19", (i % 16) * 10, Math.floor(i / 16) * 10, 10, 10);
};

type Props = { id: string; label: string; player: RefObject<HTMLIFrameElement> };

const PixelScene = ({ id, label, player }: Props) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const clock = useSongClock(player);
  useEffect(() => {
    const c = ref.current?.getContext("2d");
    if (!c) return;
    const film = FILMS[id] ?? [bars];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      const { time, duration } = clock();
      drawFilm(c, film, time, duration, still);
    };
    draw();
    const timer = window.setInterval(draw, 1000 / FPS);
    return () => window.clearInterval(timer);
  }, [id, clock]);
  return <canvas ref={ref} className="rc-pixels" width={W} height={H} role="img" aria-label={label} />;
};

export default PixelScene;
