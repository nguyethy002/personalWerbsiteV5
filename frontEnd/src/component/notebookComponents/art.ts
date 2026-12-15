// Illustrated art for "Tea's Notebook", drawn with canvas paths in a 320×180
// world. Everything here is original: Tea (me), Kuro (my own little death
// god), the room and the notebook.

export const W = 320, H = 180;
export const NOTE_X = 200, NOTE_REST = 98;
const EMOJI = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

// ---------- the annoying things the notebook can make vanish ----------
export type Item = { id: string; name: string; emoji: string; words: string[]; line: string };
export const ITEMS: Item[] = [
  { id: "monday", name: "Mondays", emoji: "📅", words: ["monday", "thứ hai", "thu hai"], line: "Mondays. Deleted. Exactly as I calculated." },
  { id: "alarm", name: "Alarm clocks", emoji: "⏰", words: ["alarm", "clock", "morning", "wake"], line: "No more 7 a.m. alarms. I sleep now." },
  { id: "bug", name: "Code bugs", emoji: "🐛", words: ["bug", "error"], line: "Every bug in my code. Gone. The tests pass." },
  { id: "spider", name: "Spiders", emoji: "🕷️", words: ["spider", "nhện", "nhen"], line: "The spider in my bathroom. Justice is served." },
  { id: "homework", name: "Homework", emoji: "📝", words: ["homework", "exam", "test", "quiz", "assignment", "deadline"], line: "Homework? Never heard of it." },
  { id: "rain", name: "Rain", emoji: "🌧️", words: ["rain", "storm", "mưa", "mua"], line: "Rain. Cancelled. The picnic is back on." },
  { id: "mosquito", name: "Mosquitoes", emoji: "🦟", words: ["mosquito", "muỗi", "muoi"], line: "Mosquitoes. Nobody will miss them." },
  { id: "lag", name: "Lag", emoji: "📶", words: ["lag", "wifi", "ping", "loading", "slow internet"], line: "Lag. Erased. My ping is zero now." },
  { id: "dishes", name: "Dirty dishes", emoji: "🍽️", words: ["dish", "chore", "laundry", "cleaning"], line: "The dishes. ...They washed themselves. Sort of." },
  { id: "winter", name: "Winter", emoji: "❄️", words: ["winter", "cold", "snow", "freezing"], line: "Winter. ...Wait. I liked the snow." },
];
// things that aren't on the list still vanish, with the best emoji we can find
const EXTRA: [string, string][] = [
  ["laptop computer pc macbook keyboard mouse monitor máy_tính may_tinh", "💻"], ["phone iphone smartphone điện_thoại dien_thoai", "📱"],
  ["lamp light bulb đèn den", "💡"], ["candle", "🕯️"], ["tv television", "📺"], ["camera", "📷"], ["battery charger", "🔋"],
  ["printer", "🖨️"], ["headphone earphone airpod", "🎧"], ["game controller", "🎮"], ["remote", "📡"],
  ["cockroach roach gián", "🪳"], ["fly flies", "🪰"], ["ant", "🐜"], ["rat mouse_rat chuột", "🐀"], ["snake rắn", "🐍"],
  ["bee wasp", "🐝"], ["worm", "🪱"], ["pigeon bird", "🐦"], ["dog barking", "🐕"], ["cat", "🐈"],
  ["traffic car jam kẹt_xe ket_xe", "🚗"], ["bus", "🚌"], ["train subway", "🚆"], ["plane flight jetlag", "✈️"],
  ["noise loud ồn", "📢"], ["math toán", "➗"], ["book textbook", "📚"], ["pen pencil", "✏️"], ["paper essay", "📄"],
  ["sock tất vớ", "🧦"], ["shoe", "👟"], ["shirt clothes", "👕"], ["glasses", "👓"], ["umbrella", "☂️"], ["bag backpack", "🎒"],
  ["tax bill rent money debt", "🧾"], ["hot heat summer nóng", "🥵"], ["sun sunburn", "☀️"], ["wind", "🌬️"], ["thunder lightning", "⚡"],
  ["work job meeting office overtime", "💼"], ["email inbox", "📧"], ["notification", "🔔"], ["spam ad ads popup", "🚫"], ["password", "🔑"],
  ["virus covid flu cold_sore", "🦠"], ["headache", "🤕"], ["pimple acne", "😖"], ["sleepy tired insomnia", "😴"], ["hunger hungry", "🍽️"],
  ["broccoli vegetable", "🥦"], ["onion", "🧅"], ["coffee", "☕"], ["pizza", "🍕"], ["durian sầu_riêng", "🍈"], ["cake", "🍰"],
  ["trash garbage rubbish rác", "🗑️"], ["dust bụi", "🌫️"], ["mess", "🌀"], ["door", "🚪"], ["chair", "🪑"], ["bed", "🛏️"],
  ["toilet", "🚽"], ["key keys", "🔑"], ["clock time", "🕰️"], ["calendar", "🗓️"], ["gym exercise", "🏋️"], ["stress anxiety", "😵"],
  ["sadness sad", "😢"], ["anger angry", "😠"], ["boredom bored", "🥱"], ["fear", "😱"], ["ghost", "👻"], ["darkness dark", "🌑"],
];
const matches = (text: string, key: string) => {
  const t = text.toLowerCase();
  const words = t.split(/[^\p{L}]+/u).filter(Boolean);
  return key.split(" ").some((k) => k.includes("_")
    ? t.includes(k.replace(/_/g, " "))
    : words.some((w) => w === k || w === k + "s" || w === k + "es"));
};
export function emojiFor(text: string) {
  return EXTRA.find(([k]) => matches(text, k))?.[1] ?? "📦";
}
export function otherItem(text: string): Item {
  const name = text.trim().slice(0, 40);
  return { id: "other", name, emoji: emojiFor(name), words: [], line: `"${name}". Gone. The world is slightly better.` };
}

// Kuro refuses people: relations, pronouns and names typed as First Last
const PEOPLE = [
  "me", "myself", "you", "he", "she", "him", "her", "them", "they", "someone", "somebody", "everyone", "everybody", "people", "person",
  "man", "woman", "men", "women", "boy", "girl", "guy", "kid", "baby", "ex", "mom", "mum", "mother", "dad", "father", "parent", "parents",
  "brother", "sister", "sibling", "aunt", "uncle", "cousin", "grandma", "grandpa", "grandmother", "grandfather", "son", "daughter",
  "wife", "husband", "boyfriend", "girlfriend", "bf", "gf", "crush", "friend", "friends", "bestie", "boss", "teacher", "professor",
  "classmate", "coworker", "colleague", "neighbor", "neighbour", "roommate", "landlord", "manager", "president", "student",
  "mẹ", "bố", "ba", "má", "anh", "chị", "em", "cô", "chú", "thầy", "bạn", "người", "sếp", "ông", "bà",
];
export function isPerson(text: string) {
  const words = text.toLowerCase().split(/[^\p{L}]+/u).filter(Boolean);
  if (words.some((w) => PEOPLE.includes(w))) return true;
  return /^\s*\p{Lu}\p{Ll}+(\s+\p{Lu}\p{Ll}+)+\s*$/u.test(text);
}

export function findItem(text: string) {
  const t = text.toLowerCase().trim();
  if (!t) return null;
  return ITEMS.find((it) => matches(t, it.words.map((w) => w.replace(/ /g, "_")).join(" "))) ?? null;
}

export const hash = (i: number, j = 0) => {
  const h = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
  return h - Math.floor(h);
};

type C = CanvasRenderingContext2D;
const ellipse = (c: C, x: number, y: number, rx: number, ry: number, rot = 0) => {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
};

export function emoji(c: C, e: string, x: number, y: number, size: number) {
  c.font = `${size}px ${EMOJI}`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(e, x, y);
}

// ---------- the room ----------
export function drawRoom(c: C, t: number, bolt: boolean, lampOn = true) {
  // wall
  const wall = c.createLinearGradient(0, 0, 0, 150);
  wall.addColorStop(0, "#150f2b");
  wall.addColorStop(1, "#271633");
  c.fillStyle = wall;
  c.fillRect(0, 0, W, 150);
  c.fillStyle = "rgba(255,255,255,.02)";
  for (let x = 0; x < W; x += 12) c.fillRect(x, 0, 5, 150);

  // window: sky, moon, drifting clouds, a sleeping city, rain
  c.save();
  c.beginPath();
  c.rect(198, 16, 92, 64);
  c.clip();
  const sky = c.createLinearGradient(0, 16, 0, 80);
  sky.addColorStop(0, "#090d29");
  sky.addColorStop(1, "#1c2559");
  c.fillStyle = sky;
  c.fillRect(198, 16, 92, 64);
  const glow = c.createRadialGradient(270, 32, 4, 270, 32, 42);
  glow.addColorStop(0, "rgba(246,240,205,.45)");
  glow.addColorStop(1, "rgba(246,240,205,0)");
  c.fillStyle = glow;
  c.fillRect(198, 16, 92, 64);
  c.fillStyle = "#f6f1cf";
  ellipse(c, 270, 32, 9, 9);
  c.fill();
  c.fillStyle = "rgba(170,160,120,.18)";
  ellipse(c, 267, 29, 2.4, 2);
  c.fill();
  ellipse(c, 273, 35, 1.6, 1.4);
  c.fill();
  for (let i = 0; i < 3; i++) {
    const cx = 190 + ((t * 3 + i * 45) % 130);
    c.fillStyle = "rgba(14,18,48,.75)";
    ellipse(c, cx, 26 + i * 9, 16, 3.2);
    c.fill();
    ellipse(c, cx + 8, 24 + i * 9, 9, 3);
    c.fill();
  }
  c.fillStyle = "#070a1c";
  for (const [bx, bw, bh] of [[198, 14, 18], [212, 10, 26], [222, 18, 14], [240, 12, 22], [252, 16, 12], [268, 10, 24], [278, 12, 16]]) c.fillRect(bx, 80 - bh, bw, bh);
  c.fillStyle = "#fcd34d";
  for (const [wx, wy] of [[203, 66], [215, 58], [244, 62], [271, 60], [281, 68], [226, 72]]) c.fillRect(wx, wy, 1, 1.6);
  c.strokeStyle = "rgba(170,190,255,.42)";
  c.lineWidth = 0.35;
  c.beginPath();
  for (let i = 0; i < 34; i++) {
    const rx = 198 + ((i * 37 + t * 30) % 96), ry = 14 + ((i * 53 + t * 150) % 66);
    c.moveTo(rx, ry);
    c.lineTo(rx - 1.6, ry + 6);
  }
  c.stroke();
  if (bolt) {
    c.fillStyle = "rgba(225,232,255,.6)";
    c.fillRect(198, 16, 92, 64);
    c.strokeStyle = "#fff";
    c.lineWidth = 0.9;
    c.shadowColor = "#cfe0ff";
    c.shadowBlur = 8;
    c.beginPath();
    let bx = 228, by = 16;
    c.moveTo(bx, by);
    while (by < 72) {
      bx += (hash(bx, by) - 0.5) * 12;
      by += 7;
      c.lineTo(bx, by);
    }
    c.stroke();
    c.shadowBlur = 0;
  }
  c.restore();
  // window frame
  c.strokeStyle = "#3d2c55";
  c.lineWidth = 4;
  c.strokeRect(196, 14, 96, 68);
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(244, 16); c.lineTo(244, 80);
  c.moveTo(198, 48); c.lineTo(290, 48);
  c.stroke();
  c.fillStyle = "#4a3666";
  c.fillRect(192, 82, 104, 3);

  // red velvet curtains, swaying a little
  const sway = Math.sin(t * 0.8) * 0.8;
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? 186 : 302;
    const g = c.createLinearGradient(x0 - 10, 0, x0 + 10, 0);
    g.addColorStop(0, "#4a0b18");
    g.addColorStop(0.5, "#8c1a2e");
    g.addColorStop(1, "#3d0814");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x0 - 9, 6);
    c.lineTo(x0 + 9, 6);
    c.bezierCurveTo(x0 + 6 * side + sway, 40, x0 + 10 * side, 70, x0 + 8 * side + sway, 102);
    c.lineTo(x0 - 6 * side + sway, 104);
    c.bezierCurveTo(x0 - 2 * side, 70, x0 - 10 * side, 40, x0 - 9, 6);
    c.fill();
    c.strokeStyle = "rgba(0,0,0,.25)";
    c.lineWidth = 0.6;
    for (const f of [-4, 0, 4]) {
      c.beginPath();
      c.moveTo(x0 + f, 8);
      c.quadraticCurveTo(x0 + f + side * 2 + sway, 60, x0 + f + side * 3 + sway, 100);
      c.stroke();
    }
  }
  c.fillStyle = "#2a1a12";
  c.fillRect(176, 4, 136, 3);

  // floor
  const floor = c.createLinearGradient(0, 150, 0, 180);
  floor.addColorStop(0, "#2a1a22");
  floor.addColorStop(1, "#120a0f");
  c.fillStyle = floor;
  c.fillRect(0, 150, W, 30);
  c.strokeStyle = "rgba(0,0,0,.35)";
  c.lineWidth = 0.4;
  c.beginPath();
  for (let x = 0; x < W; x += 24) { c.moveTo(x, 150); c.lineTo(x - 10, 180); }
  c.stroke();

  // moonbeam falling into the room
  c.save();
  c.globalCompositeOperation = "screen";
  const beam = c.createLinearGradient(0, 30, 0, 180);
  beam.addColorStop(0, "rgba(160,175,255,.14)");
  beam.addColorStop(1, "rgba(160,175,255,0)");
  c.fillStyle = beam;
  c.beginPath();
  c.moveTo(198, 30); c.lineTo(290, 30); c.lineTo(230, 180); c.lineTo(80, 180);
  c.fill();
  c.restore();

  // desk
  const top = c.createLinearGradient(0, 114, 0, 122);
  top.addColorStop(0, "#8a5634");
  top.addColorStop(1, "#5a361f");
  c.fillStyle = top;
  c.fillRect(150, 116, 156, 5);
  c.fillStyle = "rgba(255,220,180,.25)";
  c.fillRect(150, 116, 156, 0.6);
  c.fillStyle = "#3e2414";
  c.fillRect(150, 121, 156, 2);
  c.fillRect(156, 123, 4, 27);
  c.fillRect(296, 123, 4, 27);

  // lamp with a warm cone of light
  c.fillStyle = "#1e1b24";
  ellipse(c, 283, 115.5, 7, 1.6);
  c.fill();
  c.fillRect(282.3, 93, 1.4, 22);
  const shade = c.createLinearGradient(274, 0, 292, 0);
  shade.addColorStop(0, "#5a0f1f");
  shade.addColorStop(0.5, "#b3263f");
  shade.addColorStop(1, "#5a0f1f");
  c.fillStyle = shade;
  c.beginPath();
  c.moveTo(277, 86); c.lineTo(289, 86); c.lineTo(292, 94); c.lineTo(274, 94);
  c.fill();
  if (lampOn) {
    c.save();
    c.globalCompositeOperation = "screen";
    const cone = c.createRadialGradient(283, 96, 1, 283, 110, 44);
    cone.addColorStop(0, "rgba(255,214,150,.5)");
    cone.addColorStop(1, "rgba(255,214,150,0)");
    c.fillStyle = cone;
    c.beginPath();
    c.moveTo(274, 94); c.lineTo(292, 94); c.lineTo(322, 118); c.lineTo(236, 118);
    c.fill();
    const pool = c.createRadialGradient(283, 116, 1, 283, 116, 30);
    pool.addColorStop(0, "rgba(255,200,140,.35)");
    pool.addColorStop(1, "rgba(255,200,140,0)");
    c.fillStyle = pool;
    c.fillRect(240, 108, 90, 14);
    c.restore();
  }
  // dust drifting in the light
  for (let i = 0; i < 16; i++) {
    const dx = 120 + ((i * 41 + t * 2.4) % 180);
    const dy = 40 + ((i * 29 + Math.sin(t * 0.6 + i) * 6 + t * 1.6) % 100);
    c.fillStyle = `rgba(255,236,200,${0.25 + 0.25 * Math.sin(t + i)})`;
    ellipse(c, dx, dy, 0.45, 0.45);
    c.fill();
  }
}

// ---------- the notebook ----------
export function drawNotebook(c: C, x: number, y: number, glow: number) {
  c.save();
  if (glow > 0) {
    c.shadowColor = `rgba(225,29,72,${0.9 * glow})`;
    c.shadowBlur = 10;
  }
  const g = c.createLinearGradient(x, y, x + 15, y + 18);
  g.addColorStop(0, "#26232e");
  g.addColorStop(1, "#08070b");
  c.fillStyle = g;
  c.beginPath();
  c.roundRect(x, y, 15, 18, 1.2);
  c.fill();
  c.restore();
  c.fillStyle = "#050407";
  c.fillRect(x, y, 2, 18);
  c.fillStyle = "rgba(255,255,255,.1)";
  c.fillRect(x + 2.4, y + 0.6, 12, 0.4);
  c.fillStyle = "#cfcad8";
  c.fillRect(x + 4.5, y + 4, 8, 2.6);
  c.fillStyle = "#3a3542";
  c.fillRect(x + 5.3, y + 5, 6.4, 0.5);
  c.fillRect(x + 5.3, y + 5.9, 4.5, 0.4);
  c.fillStyle = "#b3122f";
  c.beginPath();
  c.moveTo(x + 11, y + 18); c.lineTo(x + 12.4, y + 18); c.lineTo(x + 12.2, y + 22); c.lineTo(x + 11.7, y + 21); c.lineTo(x + 11.2, y + 22);
  c.fill();
}

// ---------- Tea (me), drawn in a realistic manga style: thin ink lines and crosshatching ----------
export type TeaPose = "idle" | "blink" | "smirk" | "write" | "shock" | "hold" | "talk";
const SKIN = "#ecd3c1", INK = "#120c0c";
const ink = (c: C, w = 0.3) => { c.strokeStyle = INK; c.lineWidth = w; c.stroke(); };
const line = (c: C, p: Path2D, w = 0.3) => { c.strokeStyle = INK; c.lineWidth = w; c.stroke(p); };

// parallel ink hatching clipped to a shape (two passes make crosshatching)
function hatch(c: C, p: Path2D, cx: number, cy: number, r: number, gap: number, ang: number, a = 0.45, w = 0.14) {
  c.save();
  c.clip(p);
  c.strokeStyle = `rgba(18,12,12,${a})`;
  c.lineWidth = w;
  c.beginPath();
  const dx = Math.cos(ang), dy = Math.sin(ang);
  for (let k = -r; k <= r; k += gap) {
    const px = cx - dy * k, py = cy + dx * k;
    c.moveTo(px - dx * r, py - dy * r);
    c.lineTo(px + dx * r, py + dy * r);
  }
  c.stroke();
  c.restore();
}

function hairFill(c: C, y0: number, y1: number) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, "#221714");
  g.addColorStop(0.5, "#3a271d");
  g.addColorStop(0.8, "#7a5234");
  g.addColorStop(1, "#a97d52");
  return g;
}

// strands: many fine lines following the hair's fall
function strands(c: C, p: Path2D, pts: [number, number, number, number, number, number][], a = 0.5) {
  c.save();
  c.clip(p);
  c.strokeStyle = `rgba(14,9,8,${a})`;
  c.lineWidth = 0.12;
  c.beginPath();
  for (const [x0, y0, x1, y1, x2, y2] of pts) { c.moveTo(x0, y0); c.quadraticCurveTo(x1, y1, x2, y2); }
  c.stroke();
  c.restore();
}

function eye(c: C, x: number, y: number, side: number, pose: TeaPose) {
  if (pose === "blink") {
    c.strokeStyle = INK;
    c.lineWidth = 0.28;
    c.beginPath();
    c.moveTo(x - side * 1.1, y + 0.1);
    c.quadraticCurveTo(x, y + 0.5, x + side * 1.2, y - 0.1);
    c.stroke();
    return;
  }
  const shock = pose === "shock", lid = pose === "smirk";
  // narrow almond eye
  const e = new Path2D();
  e.moveTo(x - side * 1.15, y + 0.15);
  e.quadraticCurveTo(x - side * 0.2, y - (shock ? 0.85 : 0.62), x + side * 1.15, y - 0.2);
  e.quadraticCurveTo(x + side * 0.1, y + (shock ? 0.75 : 0.55), x - side * 1.15, y + 0.15);
  c.fillStyle = "#f6f1ec";
  c.fill(e);
  c.save();
  c.clip(e);
  const ir = shock ? 0.34 : 0.48;
  c.fillStyle = "#4b2a1c";
  ellipse(c, x + side * 0.05, y, ir, ir * 1.05);
  c.fill();
  c.fillStyle = "#080404";
  ellipse(c, x + side * 0.05, y, ir * 0.45, ir * 0.5);
  c.fill();
  c.fillStyle = "rgba(255,255,255,.85)";
  ellipse(c, x - 0.15, y - 0.2, 0.11, 0.11);
  c.fill();
  // upper lid shadow
  c.fillStyle = "rgba(60,30,30,.35)";
  c.fillRect(x - 1.5, y - 1, 3, lid ? 0.75 : 0.32);
  c.restore();
  // lash line with a sharp wing, and a fine lower line
  c.strokeStyle = INK;
  c.lineWidth = 0.32;
  c.beginPath();
  const ly = lid ? 0.28 : 0;
  c.moveTo(x - side * 1.2, y + 0.15);
  c.quadraticCurveTo(x - side * 0.2, y - (shock ? 0.88 : 0.66) + ly, x + side * 1.2, y - 0.22);
  c.lineTo(x + side * 1.75, y - 0.55);
  c.stroke();
  c.lineWidth = 0.12;
  c.beginPath();
  c.moveTo(x - side * 0.6, y + 0.48);
  c.quadraticCurveTo(x + side * 0.2, y + 0.62, x + side * 1.05, y + 0.08);
  c.stroke();
  // crease
  c.strokeStyle = "rgba(18,12,12,.45)";
  c.beginPath();
  c.moveTo(x - side * 0.7, y - 0.85);
  c.quadraticCurveTo(x + side * 0.2, y - 1.15, x + side * 1.1, y - 0.6);
  c.stroke();
}

function glasses(c: C, y: number) {
  c.strokeStyle = "#0a0708";
  c.lineWidth = 0.22;
  for (const s of [-1, 1]) {
    const x = s * 1.62;
    const p = new Path2D();
    p.moveTo(x - s * 1.35, y - 0.95);
    p.lineTo(x + s * 1.55, y - 1.25);
    p.quadraticCurveTo(x + s * 1.75, y + 0.2, x + s * 1.15, y + 1.0);
    p.lineTo(x - s * 1.0, y + 1.05);
    p.quadraticCurveTo(x - s * 1.45, y + 0.1, x - s * 1.35, y - 0.95);
    c.fillStyle = "rgba(210,225,240,.07)";
    c.fill(p);
    c.stroke(p);
    c.strokeStyle = "rgba(255,255,255,.35)";
    c.lineWidth = 0.1;
    c.beginPath();
    c.moveTo(x - s * 0.6, y + 0.8); c.lineTo(x + s * 0.3, y - 0.9);
    c.stroke();
    c.strokeStyle = "#0a0708";
    c.lineWidth = 0.22;
  }
  c.beginPath();
  c.moveTo(-0.27, y - 0.55); c.quadraticCurveTo(0, y - 0.8, 0.27, y - 0.55);
  c.moveTo(-3.15, y - 1.0); c.lineTo(-3.8, y - 0.7);
  c.moveTo(3.15, y - 1.0); c.lineTo(3.8, y - 0.7);
  c.stroke();
}

export function drawTea(c: C, ox: number, oy: number, t: number, pose: TeaPose, scale = 1) {
  c.save();
  c.translate(ox, oy);
  c.scale(scale, scale);
  c.lineCap = "round";
  c.lineJoin = "round";
  const sway = Math.sin(t * 1.3) * 0.45;
  const br = Math.sin(t * 1.9) * 0.15;

  c.fillStyle = "rgba(0,0,0,.35)";
  ellipse(c, 0, 0, 9, 1.5);
  c.fill();

  // long hair, behind the body
  const hb = new Path2D();
  hb.moveTo(0, -75.4);
  hb.bezierCurveTo(-5.6, -75.6, -7.6, -71.5, -7.3, -66);
  hb.bezierCurveTo(-7.8, -58, -9.3 + sway, -48, -8.6 + sway, -38.5);
  hb.lineTo(-6.9 + sway, -40.2); hb.lineTo(-5.6 + sway, -37.6); hb.lineTo(-4 + sway, -40);
  hb.lineTo(4 + sway, -40); hb.lineTo(5.6 + sway, -37.6); hb.lineTo(6.9 + sway, -40.2); hb.lineTo(8.6 + sway, -38.5);
  hb.bezierCurveTo(9.3 + sway, -48, 7.8, -58, 7.3, -66);
  hb.bezierCurveTo(7.6, -71.5, 5.6, -75.6, 0, -75.4);
  hb.closePath();
  c.fillStyle = hairFill(c, -75, -38);
  c.fill(hb);
  strands(c, hb, [-7.5, -6, -4.5, 4.5, 6, 7.5].map(hx => [hx * 0.7, -70, hx * 1.15 + sway, -54, hx * 1.05 + sway, -38] as [number, number, number, number, number, number]));
  line(c, hb);

  // legs in black tights
  for (const s of [-1, 1]) {
    const lg = new Path2D();
    lg.moveTo(s * 3.3, -28); lg.lineTo(s * 0.9, -28);
    lg.quadraticCurveTo(s * 1.1, -15, s * 1.5, -3.4);
    lg.lineTo(s * 2.7, -3.4);
    lg.quadraticCurveTo(s * 3.4, -15, s * 3.3, -28);
    c.fillStyle = "#19161c";
    c.fill(lg);
    line(c, lg, 0.22);
    c.strokeStyle = "rgba(255,255,255,.12)";
    c.lineWidth = 0.25;
    c.beginPath(); c.moveTo(s * 1.6, -26); c.quadraticCurveTo(s * 1.6, -15, s * 1.9, -5); c.stroke();
    // platform Mary Janes
    const sh = new Path2D();
    sh.roundRect(s * 2.1 - 2.1, -3.6, 4.2, 3.6, 0.9);
    c.fillStyle = "#09080a";
    c.fill(sh);
    line(c, sh, 0.22);
    c.strokeStyle = "rgba(255,255,255,.3)";
    c.lineWidth = 0.15;
    c.beginPath(); c.moveTo(s * 2.1 - 1.4, -3); c.lineTo(s * 2.1 + 0.4, -3); c.moveTo(s * 2.1 - 1.9, -1.1); c.lineTo(s * 2.1 + 1.9, -1.1); c.stroke();
  }

  // lace petticoat and a full black skirt with folds and hatching
  const lace = new Path2D();
  lace.moveTo(-11.4, -26.6);
  for (let i = 0; i < 10; i++) { const x = -11.4 + i * 2.28; lace.quadraticCurveTo(x + 1.14, -24.4, x + 2.28, -26.6); }
  lace.lineTo(10, -28.5); lace.lineTo(-10, -28.5); lace.closePath();
  c.fillStyle = "#e4dfe3";
  c.fill(lace);
  line(c, lace, 0.16);
  const sk = new Path2D();
  sk.moveTo(-5, -45.5);
  sk.lineTo(5, -45.5);
  sk.bezierCurveTo(7, -40, 10, -32, 11.4, -27);
  sk.quadraticCurveTo(0, -25.6, -11.4, -27);
  sk.bezierCurveTo(-10, -32, -7, -40, -5, -45.5);
  sk.closePath();
  const skg = c.createLinearGradient(-11, 0, 11, 0);
  skg.addColorStop(0, "#2b2830");
  skg.addColorStop(0.5, "#17151a");
  skg.addColorStop(1, "#0a090c");
  c.fillStyle = skg;
  c.fill(sk);
  hatch(c, sk, 5, -36, 14, 0.55, -1.2, 0.55);
  c.save();
  c.clip(sk);
  c.lineWidth = 0.16;
  for (const f of [-3.2, -1, 1.3, 3.5]) {
    c.strokeStyle = "rgba(255,255,255,.14)";
    c.beginPath(); c.moveTo(f, -44.5); c.quadraticCurveTo(f * 1.9, -36, f * 2.7, -26.5); c.stroke();
    c.strokeStyle = "rgba(0,0,0,.6)";
    c.beginPath(); c.moveTo(f + 0.4, -44.5); c.quadraticCurveTo(f * 1.9 + 0.5, -36, f * 2.7 + 0.6, -26.5); c.stroke();
  }
  c.restore();
  line(c, sk);

  // arms: long black sleeves, lace gloves
  const arm = (sx: number, ex: number, ey: number, hx: number, hy: number, front = false) => {
    const a = new Path2D();
    a.moveTo(sx, -58); a.quadraticCurveTo(ex, ey, hx, hy);
    c.strokeStyle = INK; c.lineWidth = 2.75; c.stroke(a);
    c.strokeStyle = "#1d1a21"; c.lineWidth = 2.25; c.stroke(a);
    c.strokeStyle = "rgba(255,255,255,.12)"; c.lineWidth = 0.4;
    const ha = new Path2D(); ha.moveTo(sx - 0.5, -57.4); ha.quadraticCurveTo(ex - 0.6, ey, hx - 0.5, hy - 1); c.stroke(ha);
    // gloved hand
    c.fillStyle = "#0c0a0d";
    ellipse(c, hx, hy + 0.9, 1.05, 1.45, front ? 0.6 : 0);
    c.fill();
    ink(c, 0.18);
    c.fillStyle = "rgba(236,211,193,.35)";
    for (let k = 0; k < 4; k++) { ellipse(c, hx - 0.4 + (k % 2) * 0.7, hy + 0.4 + (k >> 1) * 0.8, 0.12, 0.12); c.fill(); }
  };
  arm(-7.6, -10.4, -48, -9.6, -36.5);
  if (pose === "write") arm(7.6, 13, -54, 15.5 + Math.sin(t * 31) * 0.45, -55.5 + Math.cos(t * 23) * 0.35, true);
  else if (pose === "hold") arm(7.6, 10.5, -49, 3.5, -47, true);
  else if (pose === "shock") arm(7.6, 11.5, -50, 9.4, -57, true);
  else arm(7.6, 10.4, -48, 9.6, -36.5);
  if (pose === "write") {
    c.strokeStyle = "#ddd6df"; c.lineWidth = 0.45;
    const px = 16 + Math.sin(t * 31) * 0.45, py = -55 + Math.cos(t * 23) * 0.35;
    c.beginPath(); c.moveTo(px, py); c.lineTo(px + 2.2, py - 4); c.stroke();
  }

  // neck, with a cast shadow under the jaw
  const nk = new Path2D();
  nk.rect(-1.35, -64.5, 2.7, 6.5);
  c.fillStyle = SKIN;
  c.fill(nk);
  c.save(); c.clip(nk); c.fillStyle = "rgba(170,120,100,.45)"; c.fillRect(-1.4, -64.5, 2.8, 2.2); c.restore();
  const nks = new Path2D(); nks.rect(-1.35, -64.5, 2.7, 2); hatch(c, nks, 0, -63.5, 3, 0.35, -1.0, 0.35);
  line(c, nk, 0.2);

  // bodice, white collar, red ribbon
  const bd = new Path2D();
  bd.moveTo(-8, -58.6 + br);
  bd.quadraticCurveTo(0, -60.2, 8, -58.6 + br);
  bd.quadraticCurveTo(6.6, -52, 5.1, -45.3);
  bd.quadraticCurveTo(0, -44.6, -5.1, -45.3);
  bd.quadraticCurveTo(-6.6, -52, -8, -58.6 + br);
  bd.closePath();
  const bg = c.createLinearGradient(-8, 0, 8, 0);
  bg.addColorStop(0, "#2c2931");
  bg.addColorStop(0.55, "#17151a");
  bg.addColorStop(1, "#0a090c");
  c.fillStyle = bg;
  c.fill(bd);
  hatch(c, bd, 4, -52, 9, 0.5, -1.1, 0.55);
  line(c, bd);
  c.strokeStyle = "rgba(255,255,255,.1)";
  c.lineWidth = 0.18;
  c.beginPath(); c.moveTo(-3, -56); c.quadraticCurveTo(-2.5, -50, -2.2, -46); c.stroke();
  for (const s of [-1, 1]) {
    const cl = new Path2D();
    cl.moveTo(0, -59.6);
    cl.quadraticCurveTo(s * 2.8, -60.2, s * 3.4, -58.4);
    cl.quadraticCurveTo(s * 2.2, -56.6, 0, -57.4);
    cl.closePath();
    c.fillStyle = "#f1ede9";
    c.fill(cl);
    line(c, cl, 0.2);
  }
  c.fillStyle = "#9e1426";
  c.beginPath();
  c.moveTo(0, -57.5); c.lineTo(-1.5, -58.3); c.lineTo(-1.4, -56.6); c.closePath();
  c.moveTo(0, -57.5); c.lineTo(1.5, -58.3); c.lineTo(1.4, -56.6); c.closePath();
  c.fill();
  ink(c, 0.16);
  c.strokeStyle = "#9e1426"; c.lineWidth = 0.35;
  c.beginPath(); c.moveTo(-0.2, -57.3); c.lineTo(-0.7, -54.6); c.moveTo(0.2, -57.3); c.lineTo(0.7, -54.6); c.stroke();
  c.fillStyle = "#a8a2ae";
  for (const by of [-53.4, -51, -48.6, -46.4]) { ellipse(c, 0, by, 0.25, 0.25); c.fill(); }

  if (pose === "hold") {
    c.save();
    c.translate(-3.6, -52);
    c.rotate(-0.12);
    c.scale(0.44, 0.44);
    drawNotebook(c, 0, 0, 0.5);
    c.restore();
    const fa = new Path2D();
    fa.moveTo(-7.6, -58); fa.quadraticCurveTo(-10.2, -50, -1.5, -47.6);
    c.strokeStyle = INK; c.lineWidth = 2.75; c.stroke(fa);
    c.strokeStyle = "#1d1a21"; c.lineWidth = 2.25; c.stroke(fa);
    c.fillStyle = "#0c0a0d"; ellipse(c, -1.2, -47.2, 1.1, 1.3, 0.8); c.fill(); ink(c, 0.18);
  }

  // locks of hair falling forward over the shoulders
  for (const s of [-1, 1]) {
    const lk = new Path2D();
    lk.moveTo(s * 3.7, -70);
    lk.bezierCurveTo(s * 5, -64, s * (5.6 + sway * 0.4), -56, s * (6.3 + sway), -47.5);
    lk.lineTo(s * (5.2 + sway), -49.2);
    lk.lineTo(s * (4.6 + sway), -47.8);
    lk.bezierCurveTo(s * 4.3, -56, s * 3.9, -63, s * 3.1, -68.5);
    lk.closePath();
    c.fillStyle = hairFill(c, -70, -47);
    c.fill(lk);
    strands(c, lk, [[s * 3.6, -68, s * 4.8, -58, s * (5.4 + sway), -48], [s * 4.1, -68, s * 5.4, -58, s * (5.8 + sway), -48.5]], 0.6);
    line(c, lk, 0.24);
  }

  // face: a slim adult oval with a pointed chin
  const fc = new Path2D();
  fc.moveTo(-3.75, -70.2);
  fc.bezierCurveTo(-3.95, -67, -2.8, -64.2, 0, -63.2);
  fc.bezierCurveTo(2.8, -64.2, 3.95, -67, 3.75, -70.2);
  fc.bezierCurveTo(3.75, -74.6, -3.75, -74.6, -3.75, -70.2);
  fc.closePath();
  c.fillStyle = SKIN;
  c.fill(fc);
  // shadow down one side, crosshatched
  const fs = new Path2D();
  fs.moveTo(3.8, -71); fs.bezierCurveTo(4, -67, 2.9, -64.2, 0.2, -63.2);
  fs.bezierCurveTo(2.2, -65, 2.9, -67.5, 2.7, -71); fs.closePath();
  c.fillStyle = "rgba(190,140,120,.35)";
  c.fill(fs);
  hatch(c, fs, 3, -67, 5, 0.32, -1.0, 0.5);
  line(c, fc, 0.28);
  c.fillStyle = pose === "smirk" ? "rgba(200,90,100,.22)" : "rgba(200,90,100,.12)";
  ellipse(c, -2.3, -66.4, 0.9, 0.4); c.fill();
  ellipse(c, 2.3, -66.4, 0.9, 0.4); c.fill();

  const ey = -68.6;
  eye(c, -1.6, ey, -1, pose === "smirk" ? "idle" : pose);
  eye(c, 1.6, ey, 1, pose);
  // thin, sharp brows
  c.strokeStyle = "#20150f";
  c.lineWidth = 0.26;
  const r = pose === "smirk" ? -0.35 : pose === "shock" ? -0.5 : 0;
  c.beginPath();
  c.moveTo(-0.6, -70.1); c.quadraticCurveTo(-1.8, -70.75 + r * 0.3, -3, -70.4 + r * 0.3);
  c.moveTo(0.6, -70.1); c.quadraticCurveTo(1.8, -70.75 + r, 3, -70.4 + r);
  c.stroke();
  glasses(c, ey);
  // the anime glasses glint, sweeping across the lenses
  if (pose === "smirk" || pose === "write") {
    const g = (t * 0.9) % 1.8;
    if (g < 1) {
      c.save();
      c.beginPath(); c.rect(-3.2, ey - 1.3, 6.4, 2.4); c.clip();
      c.fillStyle = "rgba(255,255,255,.85)";
      const gx = -4.5 + g * 9;
      c.beginPath(); c.moveTo(gx, ey + 1.3); c.lineTo(gx + 0.8, ey + 1.3); c.lineTo(gx + 2, ey - 1.3); c.lineTo(gx + 1.2, ey - 1.3); c.fill();
      c.restore();
    }
  }
  // nose: a fine line and a shadow
  c.strokeStyle = "rgba(18,12,12,.75)";
  c.lineWidth = 0.14;
  c.beginPath();
  c.moveTo(0.25, -68); c.lineTo(0.45, -66.4); c.quadraticCurveTo(0.2, -66.1, -0.2, -66.3);
  c.stroke();
  // mouth
  if (pose === "talk") {
    c.fillStyle = "#3b1418";
    ellipse(c, 0, -64.85, 0.55, 0.3);
    c.fill();
    ink(c, 0.12);
  } else if (pose === "shock") {
    c.fillStyle = "#3b1418";
    ellipse(c, 0, -64.9, 0.45, 0.55);
    c.fill();
    ink(c, 0.14);
  } else {
    c.strokeStyle = "#5a2026";
    c.lineWidth = 0.22;
    c.beginPath();
    if (pose === "smirk") { c.moveTo(-0.8, -64.9); c.quadraticCurveTo(0.3, -64.8, 1.0, -65.4); }
    else { c.moveTo(-0.75, -64.9); c.quadraticCurveTo(0, -64.75, 0.75, -64.9); }
    c.stroke();
    c.strokeStyle = "rgba(18,12,12,.35)";
    c.lineWidth = 0.12;
    c.beginPath(); c.moveTo(-0.35, -64.3); c.lineTo(0.35, -64.3); c.stroke();
  }

  // bangs: sharp, separated strands
  const bn = new Path2D();
  bn.moveTo(-4.1, -68.4);
  bn.bezierCurveTo(-4.9, -73.6, -2.3, -76.1, 0, -75.9);
  bn.bezierCurveTo(2.6, -76.1, 4.9, -73.6, 4.1, -68.4);
  const tips: [number, number][] = [[3.6, -70.2], [3.1, -69.4], [2.4, -71.2], [1.6, -70.3], [0.8, -71.6], [0, -70.6], [-0.9, -71.7], [-1.7, -70.4], [-2.5, -71.3], [-3.2, -69.6], [-3.6, -70.4]];
  for (const [x, y] of tips) bn.lineTo(x, y);
  bn.closePath();
  c.fillStyle = hairFill(c, -76, -55);
  c.fill(bn);
  strands(c, bn, [[-3, -75, -3.6, -73, -3.3, -70], [-1.2, -75.6, -1.6, -73, -1.6, -70.6], [0.8, -75.6, 1.0, -73, 1.4, -70.6], [2.6, -75.2, 3.1, -73, 3.0, -69.8]], 0.65);
  line(c, bn, 0.28);
  // shock: tension lines and a sweat drop
  if (pose === "shock") {
    c.strokeStyle = INK;
    c.lineWidth = 0.25;
    c.beginPath();
    for (const [a, r] of [[-2.2, 0], [-1.6, 0.4], [-1.0, 0]] as [number, number][]) {
      const cx = 5.5, cy = -77;
      c.moveTo(cx + Math.cos(a) * (1.2 + r), cy + Math.sin(a) * (1.2 + r));
      c.lineTo(cx + Math.cos(a) * (2.6 + r), cy + Math.sin(a) * (2.6 + r));
    }
    c.stroke();
    const dy = (t * 4) % 3;
    c.fillStyle = "rgba(190,220,245,.9)";
    c.beginPath();
    c.moveTo(-4.6, -71 + dy); c.quadraticCurveTo(-5.4, -69.4 + dy, -4.6, -69 + dy); c.quadraticCurveTo(-3.8, -69.4 + dy, -4.6, -71 + dy);
    c.fill();
    ink(c, 0.12);
  }
  // glossy band
  c.strokeStyle = "rgba(255,230,210,.22)";
  c.lineWidth = 0.35;
  c.beginPath();
  c.arc(0, -71.6, 3.4, Math.PI * 1.15, Math.PI * 1.55);
  c.stroke();
  c.restore();
}

// ---------- Kuro: a gaunt, eerie death god (who secretly loves bubble tea) ----------
export type KuroMood = "idle" | "blink" | "happy" | "talk";
// fond (0..1) grows with every bubble tea: softer eyes, more sipping
export function drawKuro(c: C, x: number, y: number, t: number, mood: KuroMood, alpha: number, scale = 1, fond = 0) {
  c.save();
  c.globalAlpha = alpha;
  c.translate(x, y);
  c.scale(scale, scale);
  c.lineJoin = "round";
  c.lineCap = "round";
  const aura = c.createRadialGradient(0, -12, 4, 0, -6, 46);
  aura.addColorStop(0, "rgba(120,30,50,.25)");
  aura.addColorStop(1, "rgba(120,30,50,0)");
  c.fillStyle = aura;
  c.fillRect(-50, -60, 100, 110);
  const w = (k: number) => Math.sin(t * 2.6 + k) * 1.4;
  const hr = Math.sin(t * 0.7) * 0.05 + (mood === "talk" ? Math.sin(t * 5) * 0.03 : 0) + (mood === "happy" ? 0.08 : 0);
  const tilt = () => { c.translate(0, -24); c.rotate(hr); c.translate(0, 24); };

  // dark wisps trailing off the hem
  for (let i = 0; i < 9; i++) {
    const p = (i / 9 + t * 0.22) % 1;
    c.fillStyle = `rgba(14,10,18,${0.4 * (1 - p)})`;
    c.beginPath();
    c.arc(Math.sin(i * 3.1 + t * 0.8) * 11, 26 + p * 16, 1 + p * 3.2, 0, Math.PI * 2);
    c.fill();
  }

  c.save();
  tilt();

  // long horns, ridged, sweeping back from the hood
  for (const s of [-1, 1]) {
    const h = new Path2D();
    h.moveTo(s * 4.2, -42);
    h.bezierCurveTo(s * 8, -50, s * 13, -51, s * 13.5, -61);
    h.bezierCurveTo(s * 16.5, -52, s * 12.5, -43, s * 7.8, -38.5);
    h.closePath();
    c.fillStyle = "#2a2626";
    c.fill(h);
    c.save();
    c.clip(h);
    c.strokeStyle = "rgba(220,210,200,.3)";
    c.lineWidth = 0.18;
    c.beginPath();
    for (let k = 0; k < 9; k++) { const yy = -42 - k * 2.1; c.moveTo(s * 3, yy); c.lineTo(s * 17, yy - 2); }
    c.stroke();
    c.restore();
    hatch(c, h, s * 10, -50, 12, 0.45, 0.9, 0.5);
    line(c, h, 0.35);
  }
  c.restore();

  // tattered cloak, heavily hatched
  const ck = new Path2D();
  ck.moveTo(0, -46);
  ck.bezierCurveTo(8, -46, 11, -39, 10.5, -31);
  ck.bezierCurveTo(13.5, -29, 15, -24, 14.8, -14);
  ck.bezierCurveTo(15.5, 2, 15.5, 16, 14, 28 + w(0));
  ck.lineTo(11.5, 19); ck.lineTo(10, 31 + w(1)); ck.lineTo(7.2, 21);
  ck.lineTo(5.2, 34 + w(2)); ck.lineTo(2.4, 22); ck.lineTo(0.6, 30 + w(3));
  ck.lineTo(-2.2, 21); ck.lineTo(-4.4, 35 + w(4)); ck.lineTo(-7, 22);
  ck.lineTo(-9.4, 31 + w(5)); ck.lineTo(-11.4, 20); ck.lineTo(-13.8, 28 + w(6));
  ck.bezierCurveTo(-15.5, 16, -15.5, 2, -14.8, -14);
  ck.bezierCurveTo(-15, -24, -13.5, -29, -10.5, -31);
  ck.bezierCurveTo(-11, -39, -8, -46, 0, -46);
  ck.closePath();
  const cg = c.createLinearGradient(-15, 0, 15, 0);
  cg.addColorStop(0, "#2d2a30");
  cg.addColorStop(0.45, "#18161b");
  cg.addColorStop(1, "#08070a");
  c.fillStyle = cg;
  c.fill(ck);
  hatch(c, ck, 0, -6, 44, 0.75, -1.15, 0.6, 0.16);
  hatch(c, ck, 8, 6, 30, 0.75, 1.0, 0.45, 0.14);
  c.save();
  c.clip(ck);
  c.lineWidth = 0.22;
  for (const f of [-11, -7, -3, 3, 7, 11]) {
    c.strokeStyle = "rgba(255,255,255,.12)";
    c.beginPath(); c.moveTo(f * 0.7, -28); c.quadraticCurveTo(f * 0.95, 0, f * 0.95 - 0.6, 26); c.stroke();
    c.strokeStyle = "rgba(0,0,0,.7)";
    c.beginPath(); c.moveTo(f * 0.7 + 0.5, -28); c.quadraticCurveTo(f * 0.95 + 0.5, 0, f * 0.95, 26); c.stroke();
  }
  c.restore();

  // the cloak hangs open over a starved, ribbed chest
  const ch = new Path2D();
  ch.moveTo(-3.4, -22); ch.quadraticCurveTo(0, -23, 3.4, -22);
  ch.lineTo(2.3, -2); ch.quadraticCurveTo(0, 0, -2.3, -2); ch.closePath();
  c.fillStyle = "#b9b1a6";
  c.fill(ch);
  hatch(c, ch, 1.5, -12, 12, 0.32, -1.2, 0.55);
  c.save();
  c.clip(ch);
  c.strokeStyle = INK;
  c.lineWidth = 0.22;
  c.beginPath();
  for (let k = 0; k < 6; k++) {
    const ry = -19.5 + k * 2.8;
    c.moveTo(-3.4, ry + 1.2); c.quadraticCurveTo(-1, ry - 0.6, 0, ry + 0.4);
    c.moveTo(3.4, ry + 1.2); c.quadraticCurveTo(1, ry - 0.6, 0, ry + 0.4);
  }
  c.moveTo(0, -21.5); c.lineTo(0, -4);
  c.stroke();
  c.restore();
  line(c, ch, 0.28);
  line(c, ck, 0.4);

  // deep hood and face, tilting with the head
  c.save();
  tilt();
  c.fillStyle = "#040305";
  ellipse(c, 0, -33, 7, 9.4);
  c.fill();

  // a long, bony face: cracked, hollow-cheeked
  const fc = new Path2D();
  fc.moveTo(0, -41);
  fc.bezierCurveTo(4.6, -41, 5.2, -35.5, 4.4, -31);
  fc.bezierCurveTo(3.8, -27.6, 2.6, -24.8, 1.6, -22.6);
  fc.lineTo(-1.6, -22.6);
  fc.bezierCurveTo(-2.6, -24.8, -3.8, -27.6, -4.4, -31);
  fc.bezierCurveTo(-5.2, -35.5, -4.6, -41, 0, -41);
  fc.closePath();
  const fg = c.createLinearGradient(-5, -41, 5, -22);
  fg.addColorStop(0, "#e2dbcf");
  fg.addColorStop(1, "#9b9387");
  c.fillStyle = fg;
  c.fill(fc);
  // sunken cheeks and temples
  const cv = new Path2D();
  for (const s of [-1, 1]) {
    cv.moveTo(s * 4.2, -30.5); cv.quadraticCurveTo(s * 2.4, -28.5, s * 2.4, -25.2); cv.quadraticCurveTo(s * 3.4, -27, s * 4.2, -30.5);
    cv.moveTo(s * 4.4, -38.5); cv.quadraticCurveTo(s * 3.2, -37, s * 4.2, -35); cv.closePath();
  }
  hatch(c, cv, 0, -30, 8, 0.28, 0.8, 0.7);
  hatch(c, fc, 3, -30, 12, 0.38, -1.1, 0.4);
  line(c, fc, 0.32);
  // cracks
  c.strokeStyle = "rgba(18,12,12,.8)";
  c.lineWidth = 0.14;
  c.beginPath();
  c.moveTo(-1.2, -41); c.lineTo(-0.7, -39.2); c.lineTo(-1.5, -38); c.lineTo(-1, -36.8);
  c.moveTo(2.6, -40.4); c.lineTo(2.1, -39); c.lineTo(2.9, -37.8);
  c.stroke();
  // deep sockets with pinpoint red eyes
  for (const s of [-1, 1]) {
    c.fillStyle = "#0d0809";
    c.beginPath();
    c.moveTo(s * 0.7, -33.4);
    c.quadraticCurveTo(s * 2.2, -35.6, s * 3.7, -34.2);
    c.quadraticCurveTo(s * 3.4, -31.6, s * 1.9, -31.4);
    c.quadraticCurveTo(s * 0.8, -31.8, s * 0.7, -33.4);
    c.fill();
  }
  if (mood === "blink") {
    c.strokeStyle = "#6a1a2a";
    c.lineWidth = 0.25;
    c.beginPath();
    c.moveTo(-3.2, -32.8); c.lineTo(-1.2, -32.8);
    c.moveTo(1.2, -32.8); c.lineTo(3.2, -32.8);
    c.stroke();
  } else if (mood === "happy") {
    c.strokeStyle = "#ff3355";
    c.lineWidth = 0.35;
    c.beginPath();
    c.moveTo(-3, -32.5); c.quadraticCurveTo(-2.2, -34, -1.4, -32.5);
    c.moveTo(1.4, -32.5); c.quadraticCurveTo(2.2, -34, 3, -32.5);
    c.stroke();
  } else {
    c.shadowColor = "#ff1f45";
    c.shadowBlur = 6;
    c.fillStyle = "#ff2a4a";
    const pulse = 0.85 + Math.sin(t * 3) * 0.15;
    c.fillStyle = `hsl(${350 - fond * 12}, 100%, ${57 + fond * 15}%)`;
    c.shadowColor = c.fillStyle;
    c.shadowBlur = 6 * pulse;
    ellipse(c, -2.2, -33, 0.38 * pulse, 0.5 * pulse); c.fill();
    ellipse(c, 2.2, -33, 0.38 * pulse, 0.5 * pulse); c.fill();
    c.shadowBlur = 0;
  }
  // nasal slit and a narrow, sewn-shut mouth
  c.fillStyle = "#1a1012";
  c.beginPath();
  c.moveTo(-0.5, -29.4); c.lineTo(0, -30.6); c.lineTo(0.5, -29.4); c.closePath();
  c.fill();
  if (mood === "talk") {
    const open = 0.15 + Math.abs(Math.sin(t * 13)) * 0.55;
    c.fillStyle = "#0d0809";
    ellipse(c, 0, -25.4, 1.5, open);
    c.fill();
  }
  c.strokeStyle = INK;
  c.lineWidth = 0.22;
  c.beginPath();
  c.moveTo(-1.7, -25.6); c.quadraticCurveTo(0, mood === "happy" ? -24.8 : -25.3, 1.7, -25.6);
  c.stroke();
  if (fond > 0.3) {
    c.fillStyle = `rgba(230,110,140,${(fond - 0.3) * 0.35})`;
    ellipse(c, -3, -28.6, 1, 0.45); c.fill();
    ellipse(c, 3, -28.6, 1, 0.45); c.fill();
  }
  c.restore();
  c.lineWidth = 0.12;
  c.beginPath();
  for (const mx of [-1.2, -0.6, 0, 0.6, 1.2]) { c.moveTo(mx, -26.2); c.lineTo(mx + 0.1, -24.8); }
  c.stroke();

  // skeletal forearms and very long, jointed fingers
  for (const s of [-1, 1]) {
    c.save();
    c.translate(s * 13.5, -14 + Math.sin(t * 1.4 + s) * 0.8);
    const fa = new Path2D();
    fa.moveTo(-0.9, -4); fa.lineTo(0.9, -4); fa.lineTo(s * 1 + 0.6, 6); fa.lineTo(s * 1 - 0.6, 6); fa.closePath();
    c.fillStyle = "#c9c1b5";
    c.fill(fa);
    hatch(c, fa, 0, 1, 8, 0.3, 0.6, 0.5);
    line(c, fa, 0.25);
    c.translate(s * 1, 6.6);
    c.fillStyle = "#c9c1b5";
    ellipse(c, 0, 0, 1.4, 1.1);
    c.fill();
    ink(c, 0.22);
    for (const f of [-1, -0.35, 0.35, 1]) {
      const fx = f * 1.1;
      const seg = new Path2D();
      seg.moveTo(fx, 0.6);
      seg.lineTo(fx + s * 0.4, 3.6);
      const fl = Math.sin(t * 2.2 + f * 2 + s) * 0.4;
      seg.lineTo(fx + s * (1.1 + fl * 0.5), 6.6 - Math.abs(f));
      seg.lineTo(fx + s * (1.9 + fl), 8.4 - Math.abs(f) - fl * 0.4);
      c.strokeStyle = INK; c.lineWidth = 0.75; c.stroke(seg);
      c.strokeStyle = "#c9c1b5"; c.lineWidth = 0.45; c.stroke(seg);
      c.fillStyle = INK;
      ellipse(c, fx + s * 0.4, 3.6, 0.22, 0.22); c.fill();
      ellipse(c, fx + s * (1.1 + fl * 0.5), 6.6 - Math.abs(f), 0.2, 0.2); c.fill();
    }
    c.restore();
  }
  // happy: he sips the bubble tea, lifting it to his mouth and back
  if (mood === "happy") {
    const sip = Math.max(0, Math.sin(t * 1.8)) ** 2;
    emoji(c, "🧋", 16 - sip * 12, -3 - sip * 19, 7);
  }
  c.restore();
}

// ---------- anime impact frame: radial speed lines that flicker ----------
export function drawSpeedLines(c: C, cx: number, cy: number, a: number, t: number, tint = "10,6,14") {
  if (a <= 0.01) return;
  c.save();
  c.fillStyle = `rgba(${tint},${0.82 * a})`;
  c.fillRect(-20, -20, W + 40, H + 40);
  const f = Math.floor(t * 14);
  c.fillStyle = `rgba(245,240,232,${0.55 * a})`;
  for (let i = 0; i < 90; i++) {
    const ang = (i / 90) * Math.PI * 2 + hash(i, f) * 0.06;
    const r0 = 18 + hash(i, f + 1) * 26, r1 = 260;
    const wd = 0.004 + hash(i, f + 2) * 0.012;
    c.beginPath();
    c.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    c.lineTo(cx + Math.cos(ang - wd) * r1, cy + Math.sin(ang - wd) * r1);
    c.lineTo(cx + Math.cos(ang + wd) * r1, cy + Math.sin(ang + wd) * r1);
    c.fill();
  }
  c.restore();
}

// ---------- manga sound effects: big katakana with a thick outline, jittering ----------
export function drawSfx(c: C, text: string, x: number, y: number, size: number, rot: number, a: number, t: number, fill = "#f5efe6") {
  if (a <= 0.01) return;
  c.save();
  c.globalAlpha = a;
  const f = Math.floor(t * 12);
  c.translate(x + (hash(f, 1) - 0.5) * size * 0.06, y + (hash(f, 2) - 0.5) * size * 0.06);
  c.rotate(rot);
  c.font = `900 ${size}px "Zen Kaku Gothic New", sans-serif`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineJoin = "round";
  c.strokeStyle = "#0a0608";
  c.lineWidth = size * 0.22;
  c.strokeText(text, 0, 0);
  c.fillStyle = fill;
  c.fillText(text, 0, 0);
  c.restore();
}

// ---------- the poster: the title screen, as gothic anime key art ----------
export function drawPoster(c: C, t: number) {
  // aged parchment
  c.fillStyle = "#d8c59c";
  c.fillRect(0, 0, W, H);
  const age = c.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 210);
  age.addColorStop(0, "rgba(255,240,200,.25)");
  age.addColorStop(1, "rgba(70,40,15,.75)");
  c.fillStyle = age;
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) {
    c.fillStyle = `rgba(90,55,20,${0.04 + hash(i, 3) * 0.06})`;
    ellipse(c, hash(i, 1) * W, hash(i, 2) * H, 6 + hash(i, 4) * 22, 4 + hash(i, 5) * 14, hash(i, 6) * 3);
    c.fill();
  }
  // faded handwriting
  c.strokeStyle = "rgba(60,36,16,.32)";
  c.lineWidth = 0.45;
  for (let row = 0; row < 15; row++) {
    const y0 = 18 + row * 9.5;
    const x0 = 188 + (row % 3) * 4, x1 = 312 - (row % 4) * 6;
    c.beginPath();
    c.moveTo(x0, y0);
    for (let x = x0; x < x1; x += 2.2) {
      const h = hash(row * 97 + x, 11);
      if (h < 0.08) { c.moveTo(x + 2.2, y0); continue; }
      c.quadraticCurveTo(x + 0.6, y0 - 1.2 - h * 1.6, x + 1.1, y0 + (h - 0.5) * 0.8);
      c.quadraticCurveTo(x + 1.6, y0 + 1.1, x + 2.2, y0);
    }
    c.stroke();
  }
  // wrought-iron scrollwork on the left
  c.strokeStyle = "rgba(34,22,14,.7)";
  c.lineWidth = 1.6;
  const scroll = (x: number, y: number, r: number, dir: number) => {
    c.beginPath();
    for (let a = 0; a < Math.PI * 3.2; a += 0.12) {
      const rr = r * (1 - a / (Math.PI * 3.6));
      const px = x + Math.cos(a * dir) * rr, py = y + Math.sin(a * dir) * rr;
      if (a === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.stroke();
  };
  c.beginPath(); c.moveTo(46, 4); c.lineTo(46, 176); c.moveTo(26, 4); c.lineTo(26, 176); c.stroke();
  for (const [sx, sy, r, d] of [[36, 30, 9, 1], [36, 62, 9, -1], [36, 94, 9, 1], [36, 126, 9, -1], [36, 158, 9, 1]]) scroll(sx, sy, r, d);
  c.fillStyle = "rgba(34,22,14,.7)";
  for (const sx of [26, 46]) { c.beginPath(); c.moveTo(sx - 3, 6); c.lineTo(sx, -2); c.lineTo(sx + 3, 6); c.fill(); }
  // a blood-red moon behind them
  const moon = c.createRadialGradient(150, 62, 4, 150, 62, 64);
  moon.addColorStop(0, "rgba(150,20,30,.55)");
  moon.addColorStop(0.6, "rgba(120,15,25,.2)");
  moon.addColorStop(1, "rgba(120,15,25,0)");
  c.fillStyle = moon;
  c.fillRect(70, 0, 160, 140);
  c.fillStyle = "rgba(120,16,28,.55)";
  ellipse(c, 150, 62, 34, 34);
  c.fill();

  // Kuro looms; I stand in front with the notebook
  drawKuro(c, 150, 92, t, "idle", 1, 2.05);
  drawTea(c, 118, 176, t, "hold", 1.62);

  // the title, in the parchment's empty corner
  c.fillStyle = "#1a0f0a";
  c.textAlign = "left";
  c.textBaseline = "alphabetic";
  c.font = '800 25px "Shippori Mincho B1", "Hiragino Mincho ProN", Georgia, serif';
  c.fillText("Tea's", 196, 128);
  c.fillText("Notebook", 196, 151);
  c.fillStyle = "#9b1426";
  c.font = '700 8px "Shippori Mincho B1", "Hiragino Mincho ProN", serif';
  c.fillText("茶 の ノ ー ト", 198, 163);
  c.fillStyle = "rgba(26,15,10,.7)";
  c.font = '600 5px "Zen Kaku Gothic New", system-ui, sans-serif';
  c.fillText("STARRING TEA  ·  AND KURO, A MINOR DEATH GOD", 198, 171);
}

// ---------- things crumbling into embers ----------
type Particle = { x: number; y: number; col: string };
const cache = new Map<string, Particle[]>();
export function particlesOf(e: string, size: number): Particle[] {
  const key = e + size;
  const hit = cache.get(key);
  if (hit) return hit;
  const N = 48;
  const cv = document.createElement("canvas");
  cv.width = N; cv.height = N;
  const c = cv.getContext("2d", { willReadFrequently: true })!;
  emoji(c, e, N / 2, N / 2 + 2, 40);
  const d = c.getImageData(0, 0, N, N).data;
  const out: Particle[] = [];
  for (let y = 0; y < N; y += 2) {
    for (let x = 0; x < N; x += 2) {
      const i = (y * N + x) * 4;
      if (d[i + 3] > 120) out.push({ x: ((x - N / 2) / N) * size, y: ((y - N / 2) / N) * size, col: `rgb(${d[i]},${d[i + 1]},${d[i + 2]})` });
    }
  }
  cache.set(key, out);
  return out;
}

export function drawVanish(c: C, e: string, x: number, y: number, size: number, d: number) {
  // the thing itself fades and burns from the bottom up, while embers rise off it
  c.save();
  c.globalAlpha = Math.max(0, 1 - d * 1.3);
  if (d > 0) {
    c.shadowColor = "#ff3355";
    c.shadowBlur = 10 * d;
  }
  emoji(c, e, x, y, size);
  c.restore();
  if (d <= 0) return;
  const ps = particlesOf(e, size);
  ps.forEach((p, i) => {
    if (i % 3) return;
    const h = hash(i, 7);
    if (h > d) return;
    const k = (d - h) / (1 - h + 0.001);
    if (k > 1) return;
    const r = (0.35 + h * 0.5) * (1 - k * 0.6);
    c.globalAlpha = (1 - k) * 0.95;
    c.fillStyle = h > 0.5 ? "#ff3355" : h > 0.2 ? "#ffb347" : "#fff1d6";
    c.shadowColor = "#ff3355";
    c.shadowBlur = 4;
    ellipse(c, x + p.x + Math.sin(h * 40 + k * 4) * k * 10, y + p.y - k * 40, r, r);
    c.fill();
  });
  c.shadowBlur = 0;
  c.globalAlpha = 1;
}
