import { useCallback, useEffect, useRef, useState } from "react";
import "../../styles/notebook/Notebook.sass";
import { H, ITEMS, NOTE_REST, NOTE_X, W, drawKuro, drawNotebook, drawPoster, drawRoom, drawSfx, drawSpeedLines, drawTea, drawVanish, emoji, findItem, emojiFor, isPerson, otherItem, type Item, type TeaPose } from "./art";

// "Tea's Notebook": a small cinematic anime game, my tribute to my favourite
// anime. A black notebook falls into my room, along with Kuro, a sleepy minor
// death god who loves bubble tea. Any annoying THING written in it vanishes.
// All art, characters, rules and lines here are original.
const SCALE = 3;
const DW = W * SCALE, DH = H * SCALE;
const SAVE = "teanotebook.v1";
type Phase = "title" | "intro" | "rules" | "write" | "banish" | "result" | "ending";
type Extra = { name: string; emoji: string };
type Save = { got: string[]; extra: Extra[]; apples: number; done: boolean; sound: boolean };
const fresh: Save = { got: [], extra: [], apples: 0, done: false, sound: true };
const load = (): Save => {
  try {
    return { ...fresh, ...JSON.parse(localStorage.getItem(SAVE) || "{}") };
  } catch {
    return fresh;
  }
};

const INTRO = [
  "Midnight. Something black falls past the window...",
  "...and lands on my desk. A notebook.",
  "Then something floats out of it.",
  "KURO: Good evening. I'm Kuro. A death god. ...A minor one.",
  "KURO: I dropped my notebook. Also, do you have any bubble tea?",
  "TEA: ...What.",
  "KURO: Read the rules. I'll wait. Bubble tea would help me wait.",
];
const KURO_FROM = 2;
const ENDING = [
  "TEA: Ten things. All gone.",
  "KURO: You emptied my whole list. Even I'm impressed.",
  "TEA: The world is perfect now. ...Too perfect.",
  "KURO: Then there's only one thing left to do. Bubble tea.",
  "★ TRUE ENDING ★  Everything annoying has vanished. Thanks for playing!",
];
const REFUSE = "KURO: Ah, no. My notebook only takes annoying THINGS. Never people.";
const QUIPS = [
  "KURO: Clean work. I'd give that a nine out of ten.",
  "KURO: ...So. Bubble tea now?",
  "KURO: I've been a death god for 600 years. That was satisfying.",
  "KURO: Write 'less sugar' next. Wait, no. Don't.",
  "KURO: You're scarier than me. I'm not complaining.",
];
const BANISH_MS = 2800;
// story beats as the list empties
const BEATS: Record<number, [string, string]> = {
  3: ["CHAPTER TWO · THE LIST", "KURO: Three down. You're getting good at this. Too good."],
  6: ["CHAPTER THREE · TOO PERFECT", "KURO: The city is quieter. The rain asked me where everyone's alarms went."],
};
// bubble tea milestones: Kuro warms up
const TEA_LINES: Record<number, string> = {
  3: "KURO: Three bubble teas. ...You may call me Kuro-sama. No, just Kuro. Fine.",
  5: "KURO: Five. I'm not saying we're friends. ...But we're friends.",
  10: "KURO: Ten. Fine. I'll let you read my page. Don't laugh. (Kuro's Page is open below.)",
  25: "KURO: Twenty-five. If I ever get a second notebook, I'm writing 'empty cup' in it.",
};
const SECRET_AT = 10;

// ---------- sound: little stings composed in code ----------
let actx: AudioContext | null = null;
const tone = (on: boolean, freq: number, ms: number, type: OscillatorType = "sine", vol = 0.05) => {
  if (!on) return;
  try {
    actx ??= new AudioContext();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(vol, actx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + ms / 1000);
    o.connect(g).connect(actx.destination);
    o.start(); o.stop(actx.currentTime + ms / 1000);
  } catch { /* no audio, no problem */ }
};
type Note = [number, number, number, OscillatorType, number];
const STINGS: Record<string, Note[]> = {
  land: [[0, 58, 700, "triangle", 0.2], [0, 87, 500, "sawtooth", 0.05]],
  rise: [[0, 220, 500, "sine", 0.06], [180, 277, 500, "sine", 0.06], [360, 330, 600, "sine", 0.06], [540, 440, 900, "sine", 0.05]],
  dun: [[0, 110, 300, "sawtooth", 0.07], [320, 82, 900, "sawtooth", 0.08]],
  vanish: [[0, 880, 120, "triangle", 0.04], [70, 660, 120, "triangle", 0.04], [140, 440, 160, "triangle", 0.04], [210, 220, 300, "triangle", 0.05]],
  fin: [[0, 262, 900, "sine", 0.05], [0, 330, 900, "sine", 0.04], [0, 392, 900, "sine", 0.04], [450, 523, 1200, "sine", 0.05]],
  catch: [[0, 988, 90, "sine", 0.05], [80, 1319, 140, "sine", 0.05]],
  start: [[0, 392, 200, "sine", 0.05], [120, 587, 400, "sine", 0.05]],
};
const sting = (on: boolean, kind: keyof typeof STINGS) =>
  STINGS[kind].forEach(([at, f, ms, type, vol]) => setTimeout(() => tone(on, f, ms, type, vol), at));
const thunder = (on: boolean) => { tone(on, 44, 1300, "triangle", 0.12); setTimeout(() => tone(on, 33, 1600, "sine", 0.1), 140); };

// Dutch angle: the camera tilts on dramatic beats
function roll(s: { phase: Phase; line: number; t0: number }, now: number) {
  if (s.phase === "intro" && s.line === 5) return -0.07;
  if (s.phase === "intro" && (s.line === 2 || s.line === 3)) return 0.05;
  if (s.phase === "banish") { const e = (now - s.t0) / BANISH_MS; return e > 0.42 && e < 0.8 ? -0.06 : 0; }
  return 0;
}

// Where the camera looks: [x, y, zoom, letterbox]
type Shot = [number, number, number, boolean];
function shot(s: { phase: Phase; line: number; speaker: string; t0: number }, now: number): Shot {
  const t = now / 1000;
  if (s.phase === "title") return [160, 90, 1 + Math.sin(t * 0.2) * 0.02, false];
  if (s.phase === "intro") {
    if (s.line === 0) return [244, 46, 2.3, true];
    if (s.line === 1) return [208, 106, 2.6, true];
    if (s.line === 2) return [188, 90, 1.8, true];
    if (s.line === 5) return [122, 82, 4.2, true];
    return [168, 64, 2.5, true];
  }
  if (s.phase === "banish") return (now - s.t0) / BANISH_MS < 0.42 ? [207, 96, 2.3, true] : [200, 84, 1.7, true];
  if (s.phase === "result" || s.phase === "ending") {
    if (s.speaker === "kuro") return [168, 64, 2.4, true];
    if (s.speaker === "tea") return [122, 86, 3.0, true];
    return [160, 90, 1.15, true];
  }
  if (s.phase === "rules") return [160, 90, 1.1, true];
  return [160, 90, 1, false];
}

const speakerOf = (text: string) => (text.startsWith("KURO:") ? "KURO" : text.startsWith("TEA:") ? "TEA" : "");

const TeaNotebook = () => {
  const cv = useRef<HTMLCanvasElement>(null);
  const [save, setSave] = useState<Save>(load);
  const [phase, setPhase] = useState<Phase>("title");
  const [line, setLine] = useState(0);
  const [typed, setTyped] = useState("");
  const [text, setText] = useState("");
  const [shown, setShown] = useState("");
  const [toast, setToast] = useState("");
  const [quipped, setQuipped] = useState(false);
  const [card, setCard] = useState("");
  const [beat, setBeat] = useState<[string, string] | null>(null);
  const [page, setPage] = useState(false);

  // what the drawing loop needs, without re-rendering
  const st = useRef({
    phase: "title" as Phase, t0: 0, item: null as Item | null, noteY: -30,
    boba: null as null | { x: number; y: number; v: number }, nextBoba: 0,
    kuro: false, kuroA: 0, happy: 0, line: 0, speaker: "", landed: false, shake: 0, bolt: 0, nextBolt: 0, bars: 0,
    cam: { x: 160, y: 90, z: 1, r: 0 }, view: { sx: 0, sy: 0, vw: W, vh: H },
    talking: false, fond: 0, lineT: 0, lastKey: "",
  });
  const speaker = speakerOf(text);
  st.current.phase = phase;
  st.current.line = line;
  st.current.speaker = speaker.toLowerCase();
  st.current.fond = Math.min(1, save.apples / 25);
  const sound = save.sound;
  const soundRef = useRef(sound);
  soundRef.current = sound;

  useEffect(() => localStorage.setItem(SAVE, JSON.stringify(save)), [save]);

  // typewriter for the dialog box
  useEffect(() => {
    setShown("");
    if (!text) return;
    const body = text.replace(/^(KURO|TEA): /, "");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setShown(body.slice(0, i));
      if (i % 3 === 0 && body[i - 1] !== " ") tone(sound, speakerOf(text) === "KURO" ? 330 : 660, 30, "sine", 0.015);
      if (i >= body.length) clearInterval(id);
    }, 32);
    return () => clearInterval(id);
  }, [text, sound]);

  // ---------- the film ----------
  useEffect(() => {
    const screen = cv.current!.getContext("2d")!;
    let raf = 0;
    const frame = (now: number) => {
      const s = st.current;
      const t = now / 1000;

      const key = s.phase + ":" + s.line + ":" + s.speaker;
      if (key !== s.lastKey) { s.lastKey = key; s.lineT = now; }
      // camera
      const [tx, ty, tz, bars] = shot(s, now);
      const k = tz > 3 ? 0.2 : 0.06;
      s.cam.x += (tx - s.cam.x) * k; s.cam.y += (ty - s.cam.y) * k; s.cam.z += (tz - s.cam.z) * k;
      s.bars += ((bars ? 1 : 0) - s.bars) * 0.07;
      const vw = W / s.cam.z, vh = H / s.cam.z;
      let sx = Math.min(W - vw, Math.max(0, s.cam.x - vw / 2));
      let sy = Math.min(H - vh, Math.max(0, s.cam.y - vh / 2));
      if (s.shake > 0.2) { sx += ((Math.random() - 0.5) * s.shake) / s.cam.z; sy += ((Math.random() - 0.5) * s.shake) / s.cam.z; s.shake *= 0.86; }
      sx = Math.min(W - vw, Math.max(0, sx)); sy = Math.min(H - vh, Math.max(0, sy));
      s.view = { sx, sy, vw, vh };
      // draw the world through the camera, so close-ups stay sharp; tilt for dutch angles
      s.cam.r += (roll(s, now) - s.cam.r) * 0.12;
      const over = 1 + Math.abs(s.cam.r) * 1.6;
      screen.setTransform(1, 0, 0, 1, 0, 0);
      screen.translate(DW / 2, DH / 2);
      screen.rotate(s.cam.r);
      screen.scale(over, over);
      screen.translate(-DW / 2, -DH / 2);
      screen.transform(DW / vw, 0, 0, DH / vh, (-sx * DW) / vw, (-sy * DH) / vh);
      const c = screen;

      if (now > s.nextBolt && s.phase !== "title") { s.bolt = now + 180; s.nextBolt = now + 9000 + Math.random() * 7000; thunder(soundRef.current); }
      const bolt = now < s.bolt;
      const tq = Math.floor(t * 12) / 12; // characters animate "on twos", like TV anime
      if (s.phase === "title") {
        drawPoster(c, t);
        screen.setTransform(1, 0, 0, 1, 0, 0);
        raf = requestAnimationFrame(frame);
        return;
      }
      drawRoom(c, t, bolt);

      // the notebook: slow-motion fall past the window, then a hard landing
      if (s.phase !== "title") {
        const slow = s.phase === "intro" && s.line === 0;
        const target = slow ? 42 : NOTE_REST;
        if (s.noteY < target) {
          s.noteY = Math.min(target, s.noteY + (slow ? 0.28 : 7));
          if (s.noteY >= NOTE_REST && !s.landed) { s.landed = true; s.shake = 8; sting(soundRef.current, "land"); }
        }
        if (s.noteY < NOTE_REST) {
          c.globalAlpha = 0.2; drawNotebook(c, NOTE_X, s.noteY - 8, 0);
          c.globalAlpha = 0.08; drawNotebook(c, NOTE_X, s.noteY - 16, 0);
          c.globalAlpha = 1;
        }
        const glow = s.phase === "write" || s.phase === "banish" ? Math.sin(t * 3) * 0.5 + 0.5 : 0;
        drawNotebook(c, NOTE_X, s.noteY, glow);
      }

      // the written thing rises over the notebook and burns away into embers
      if (s.phase === "banish" && s.item) {
        const e = (now - s.t0) / BANISH_MS;
        const d = Math.max(0, (e - 0.42) / 0.5);
        const y = 80 - Math.min(1, e * 3) * 8 + Math.sin(t * 4) * 0.6;
        const imp = e < 0.42 ? 0 : Math.max(0, 1 - Math.abs(e - 0.5) / 0.12);
        drawSpeedLines(c, NOTE_X + 7.5, y, imp, t, "40,0,14");
        if (d < 1.05) drawVanish(c, s.item.emoji, NOTE_X + 7.5, y, 18, Math.min(1, d));
        if (e > 0.4 && e < 0.52) { c.fillStyle = "rgba(225,29,72,.16)"; c.fillRect(0, 0, W, H); }
      }

      // Kuro rises out of the notebook in smoke, then floats beside me
      if (s.kuro && s.phase !== "title") {
        s.kuroA = Math.min(1, s.kuroA + 0.008);
        if (s.kuroA < 1) {
          for (let i = 0; i < 18; i++) {
            const p = (i / 18 + t * 0.35) % 1;
            c.fillStyle = `rgba(36,18,56,${0.5 * (1 - p) * (1 - s.kuroA)})`;
            c.beginPath();
            c.arc(NOTE_X + 7.5 + Math.sin(i * 2.3 + t * 2) * (5 + p * 16), NOTE_REST + 4 - p * 50, 2.5 + p * 8, 0, Math.PI * 2);
            c.fill();
          }
        }
        const happy = now < s.happy || (s.fond > 0.4 && t % 12 < 2.6);
        const blink = Math.floor(t * 10) % 41 === 3;
        const talk = s.speaker === "kuro" && s.talking;
        const ky = 86 + Math.sin(tq * 1.6) * 2 + (1 - s.kuroA) * 34;
        const kx = 168 + Math.sin(tq * 0.6) * 3;
        drawKuro(c, kx, ky, tq, talk ? "talk" : happy ? "happy" : blink ? "blink" : "idle", s.kuroA, 0.75, s.fond);
      }

      // manga sound effects
      if (s.phase === "intro" && (s.line === 2 || s.line === 3)) {
        const a = Math.min(1, (now - s.lineT) / 600);
        for (let i = 0; i < 4; i++) drawSfx(c, "ゴ", 196 + (i % 2) * 9, 40 + i * 13, 11 - i * 0.6, 0.15, a * 0.9, t + i, "#d8cfe6");
        for (let i = 0; i < 3; i++) drawSfx(c, "ゴ", 142 - (i % 2) * 8, 46 + i * 13, 10 - i * 0.6, -0.15, a * 0.8, t + i + 5, "#d8cfe6");
      }
      if (bolt) drawSfx(c, "ゴロゴロ", 262, 30, 9, 0.1, 0.9, t, "#e6ecff");

      // me
      const writing = s.phase === "banish" && now - s.t0 < 1000;
      const shock = s.phase === "intro" && s.line === 5;
      const teaTalk = s.speaker === "tea" && s.talking;
      const pose: TeaPose = writing ? "write"
        : shock ? "shock"
        : teaTalk ? (Math.floor(t * 9) % 2 ? "talk" : "idle")
        : (s.phase === "result" || s.phase === "ending") && s.speaker === "tea" ? "smirk"
        : Math.floor(t * 10) % 38 === 0 ? "blink" : "idle";
      let jump = 0;
      if (shock) {
        const k2 = (now - s.lineT) / 1000;
        drawSpeedLines(c, 122, 81, Math.min(1, k2 * 4) * (k2 < 2.2 ? 1 : Math.max(0, 1 - (k2 - 2.2))), t);
        jump = k2 < 0.35 ? Math.sin((k2 / 0.35) * Math.PI) * 3 : 0;
      }
      // a small hop whenever a new line of mine starts
      if (teaTalk) { const k3 = (now - s.lineT) / 1000; if (k3 < 0.25) jump = Math.sin((k3 / 0.25) * Math.PI) * 1.2; }
      drawTea(c, 122, 150 - jump, tq, pose);
      if (shock) {
        const k4 = (now - s.lineT) / 1000;
        const pop = k4 < 0.15 ? k4 / 0.15 * 1.3 : 1.3 - Math.min(0.3, (k4 - 0.15) * 2);
        drawSfx(c, "ドン!!", 136, 70, 7 * pop, -0.18, Math.min(1, k4 * 8), t, "#ffffff");
      }

      // bubble tea falling from the sky
      const playing = s.phase === "write" || s.phase === "result" || s.phase === "banish";
      if (playing && !s.boba && now > s.nextBoba) s.boba = { x: 24 + Math.random() * 270, y: -10, v: 0.4 };
      if (s.boba) {
        s.boba.y += s.boba.v; s.boba.v = Math.min(1.6, s.boba.v + 0.012);
        c.save(); c.translate(s.boba.x, s.boba.y); c.rotate(Math.sin(t * 3) * 0.2); emoji(c, "🧋", 0, 0, 11); c.restore();
        if (s.boba.y > H + 10) { s.boba = null; s.nextBoba = now + 7000 + Math.random() * 6000; }
      }

      if (s.phase === "banish") {
        const e = (now - s.t0) / BANISH_MS;
        if (e > 0.42 && e < 0.75) drawSfx(c, "ザァッ", NOTE_X + 8, 64, 12 * (1 + Math.max(0, 0.48 - e) * 4), 0.12, Math.min(1, (0.75 - e) * 6), t, "#ffe6ea");
        // impact frame: one beat of red monochrome
        if (e > 0.42 && e < 0.47) {
          c.save();
          c.setTransform(1, 0, 0, 1, 0, 0);
          c.globalCompositeOperation = "color";
          c.fillStyle = "#c0142f"; c.fillRect(0, 0, DW, DH);
          c.globalCompositeOperation = "multiply";
          c.fillStyle = "#ff8a9a"; c.fillRect(0, 0, DW, DH);
          c.restore();
        }
      }
      // shock: a white-flash inverted frame at the cut
      if (s.phase === "intro" && s.line === 5 && now - s.lineT < 110) {
        c.save();
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.globalCompositeOperation = "difference";
        c.fillStyle = "#fff"; c.fillRect(0, 0, DW, DH);
        c.restore();
      }

      // grade: deep vignette, a red edge, lightning flash
      const g = c.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, 200);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, s.phase === "title" ? "rgba(10,0,6,.88)" : "rgba(40,0,14,.6)");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      if (bolt) { c.fillStyle = "rgba(220,228,255,.14)"; c.fillRect(0, 0, W, H); }

      // screen-space: film grain and letterbox
      screen.setTransform(1, 0, 0, 1, 0, 0);
      for (let i = 0; i < 220; i++) {
        screen.fillStyle = i % 2 ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.06)";
        screen.fillRect(Math.random() * DW, Math.random() * DH, 2, 2);
      }
      // cut-in: a slanted panel slides across with a close-up of my eyes as I write
      if (s.phase === "banish") {
        const e = (now - s.t0) / BANISH_MS;
        if (e > 0.06 && e < 0.4) {
          const slide = Math.min(1, (e - 0.06) / 0.05), out = Math.max(0, (e - 0.35) / 0.05);
          const off = (1 - slide) * -DW + out * DW;
          const y0 = DH * 0.3, y1 = DH * 0.56, sk = 40;
          screen.save();
          screen.translate(off, 0);
          screen.beginPath();
          screen.moveTo(0, y0 + sk); screen.lineTo(DW, y0 - sk * 0.2); screen.lineTo(DW, y1 - sk); screen.lineTo(0, y1 + sk * 0.2); screen.closePath();
          screen.fillStyle = "#0b0709"; screen.fill();
          screen.save();
          screen.clip();
          const k = 46;
          screen.setTransform(k, 0, 0, k, off + DW / 2, (y0 + y1) / 2 + 68.4 * k);
          drawTea(screen, 0, 0, tq, "write");
          screen.restore();
          screen.strokeStyle = "#f5efe6"; screen.lineWidth = 5; screen.stroke();
          screen.strokeStyle = "#c0142f"; screen.lineWidth = 2; screen.stroke();
          screen.restore();
        }
      }
      const bh = Math.round(s.bars * DH * 0.11);
      if (bh > 0) { screen.fillStyle = "#000"; screen.fillRect(0, 0, DW, bh); screen.fillRect(0, DH - bh, DW, bh); }
      raf = requestAnimationFrame(frame);
    };
    st.current.nextBoba = performance.now() + 6000;
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // ---------- story ----------
  const say = (s: string) => setText(s);
  const start = () => {
    sting(sound, "start");
    const s = st.current;
    if (save.got.length || save.done) {
      Object.assign(s, { kuro: true, kuroA: 1, noteY: NOTE_REST, landed: true });
      setPhase("write");
      say("KURO: You're back. What should vanish next?");
    } else {
      Object.assign(s, { kuro: false, kuroA: 0, landed: false, noteY: -30, bars: 1, cam: { x: 244, y: 46, z: 2.3 }, nextBolt: performance.now() + 2800 });
      setPhase("intro"); setLine(0); setText("");
      setCard("CHAPTER ONE · THE NOTEBOOK");
      setTimeout(() => { setCard(""); say(INTRO[0]); }, 2600);
    }
  };
  const body = text.replace(/^(KURO|TEA): /, "");
  const finished = shown.length >= body.length;
  st.current.talking = !!text && !finished;
  const next = useCallback(() => {
    if (!finished) { setShown(body); return; }
    if (phase === "intro") {
      if (line + 1 < INTRO.length) {
        if (line + 1 === KURO_FROM) { st.current.kuro = true; sting(sound, "rise"); }
        if (INTRO[line + 1] === "TEA: ...What.") sting(sound, "dun");
        setLine(line + 1); say(INTRO[line + 1]);
      } else { setPhase("rules"); setText(""); }
    } else if (phase === "result") {
      if (beat) {
        setCard(beat[0]); setTimeout(() => setCard(""), 2400);
        sting(sound, "rise"); say(beat[1]); setBeat(null); setQuipped(true); return;
      }
      if (!quipped && text.startsWith("TEA:") && Math.random() < 0.6) {
        setQuipped(true); say(QUIPS[Math.floor(Math.random() * QUIPS.length)]); return;
      }
      if (save.got.length === ITEMS.length && !save.done) { setPhase("ending"); setLine(0); say(ENDING[0]); }
      else { setPhase("write"); say("TEA: What should vanish next?"); }
    } else if (phase === "ending") {
      if (line + 1 < ENDING.length) {
        setLine(line + 1); say(ENDING[line + 1]);
        if (line + 1 === ENDING.length - 1) { sting(sound, "fin"); setCard("FIN"); setTimeout(() => setCard(""), 3400); }
      } else { setSave((s) => ({ ...s, done: true })); setPhase("write"); say("KURO: ...Or is it? Keep writing."); }
    }
  }, [finished, body, text, sound, phase, line, save.got.length, save.done, quipped, beat]);

  const write = (e: React.FormEvent) => {
    e.preventDefault();
    const name = typed.trim();
    if (!name || phase !== "write") return;
    setTyped("");
    setQuipped(false);
    if (isPerson(name)) {
      tone(sound, 140, 300, "sawtooth", 0.04);
      setPhase("result"); say(REFUSE);
      return;
    }
    const item = findItem(name) ?? otherItem(name);
    st.current.item = item; st.current.t0 = performance.now();
    setPhase("banish"); setText("");
    for (let i = 0; i < 6; i++) setTimeout(() => tone(sound, 2000 + Math.random() * 800, 25, "sawtooth", 0.008), i * 120);
    setTimeout(() => { sting(sound, "vanish"); st.current.shake = 6; }, BANISH_MS * 0.42);
    setTimeout(() => {
      setPhase("result");
      if (item.id === "other") {
        say(`TEA: ${item.line}`);
        const key = item.name.toLowerCase();
        setSave((s) => s.extra.some((x) => x.name.toLowerCase() === key) ? s : { ...s, extra: [...s.extra, { name: item.name, emoji: item.emoji }].slice(-24) });
        return;
      }
      const already = save.got.includes(item.id);
      say(`TEA: ${item.line}${already ? " (Already gone, but okay.)" : ""}`);
      if (!already) {
        setSave((s) => ({ ...s, got: [...s.got, item.id] }));
        const b = BEATS[save.got.length + 1];
        if (b) setBeat(b);
      }
    }, BANISH_MS);
  };

  // keyboard: Enter / Space moves the story on
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLButtonElement) return;
      if (e.key !== "Enter" && e.key !== " ") return;
      if (phase === "title") { e.preventDefault(); start(); }
      else if (phase === "intro" || phase === "result" || phase === "ending") { e.preventDefault(); next(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // click the screen: catch bubble tea, or move the story on
  const onScreen = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const v = st.current.view;
    const x = v.sx + ((e.clientX - r.left) / r.width) * v.vw, y = v.sy + ((e.clientY - r.top) / r.height) * v.vh;
    const b = st.current.boba;
    if (b && Math.hypot(x - b.x, y - b.y) < 10) {
      st.current.boba = null;
      st.current.nextBoba = performance.now() + 8000 + Math.random() * 6000;
      st.current.happy = performance.now() + 1800;
      const n = save.apples + 1;
      setSave((s) => ({ ...s, apples: s.apples + 1 }));
      sting(sound, "catch");
      setToast(`+1 🧋 ${n >= 10 ? "Kuro adores you" : n >= 5 ? "Kuro is your friend" : "Kuro is happy"}`); setTimeout(() => setToast(""), 1100);
      if (TEA_LINES[n] && (phase === "write" || phase === "result")) {
        setQuipped(true); setPhase("result"); say(TEA_LINES[n]);
      }
      return;
    }
    if (phase === "title") start();
    else if (phase === "intro" || phase === "result" || phase === "ending") next();
  };

  const reset = () => {
    if (!window.confirm("Bring everything back and start over?")) return;
    setSave((s) => ({ ...s, got: [], extra: [], apples: 0, done: false }));
    setPhase("title"); setText("");
  };

  const dialog = phase === "intro" || phase === "result" || phase === "ending" || phase === "write";

  return (
    <div className="pn">
      <header className="pn-hero">
        <span className="pn-kicker">My favourite anime</span>
        <h1>Tea's Notebook</h1>
        <p>
          A little cinematic tribute to Death Note, starring me and Kuro, my very own (very minor) death god. Write
          something annoying in the notebook and watch it vanish.
        </p>
      </header>

      <div className="pn-console">
        <div className="pn-hud" aria-label="Progress">
          <span>
            Vanished {save.got.length}/{ITEMS.length}
            {save.done && " ★"}
          </span>
          <span title="Bubble tea caught for Kuro">🧋 {save.apples}{save.apples < SECRET_AT ? ` / ${SECRET_AT}` : " ♥"}</span>
          <button onClick={() => setSave((s) => ({ ...s, sound: !s.sound }))} aria-pressed={save.sound}>
            {save.sound ? "Sound on" : "Sound off"}
          </button>
        </div>

        <div className="pn-screen">
          <canvas
            ref={cv}
            width={DW}
            height={DH}
            onPointerDown={onScreen}
            aria-label="Tea stands in a moonlit room by a desk with a black notebook. Kuro, a small hooded death god, floats beside her. Click falling bubble tea to catch it."
          />
          {phase === "title" && (
            <button className="pn-title" onClick={start}>
              <span className="sr-only">Tea's Notebook: begin</span>
              <span className="pn-start" aria-hidden="true">▶ Begin</span>
            </button>
          )}
          {phase === "rules" && (
            <div className="pn-rules" role="dialog" aria-label="The notebook's rules">
              <h2>The Rules</h2>
              <ol>
                <li>Write something annoying in this notebook, and it vanishes.</li>
                <li>Things only. Never people.</li>
                <li>Snacks eaten while writing taste 30% more dramatic.</li>
                <li>Bubble tea may fall from the sky. Catch it for Kuro.</li>
                <li>Make ten things vanish. Something happens.</li>
                <li>Ten bubble teas, and Kuro shares a secret.</li>
              </ol>
              <button
                className="pn-btn"
                autoFocus
                onClick={() => {
                  sting(sound, "start");
                  setPhase("write");
                  say("TEA: Fine. Let's test it. What's the most annoying thing?");
                }}
              >
                Start writing
              </button>
            </div>
          )}
          {page && (
            <div className="pn-rules pn-page" role="dialog" aria-label="Kuro's Page">
              <h2>Kuro's Page</h2>
              <ol>
                <li>Rank: minor death god. 600 years. Mostly paperwork.</li>
                <li>Dropped the notebook on purpose. The human world has bubble tea.</li>
                <li>Order: brown sugar, extra pearls, 30% sweet. Do not argue.</li>
                <li>Has never written a person's name. Thinks it's rude.</li>
                <li>Pretends not to like Tea's playlist. Hums it anyway.</li>
              </ol>
              <button className="pn-btn" autoFocus onClick={() => setPage(false)}>
                Close
              </button>
            </div>
          )}
          {card && (
            <div className={`pn-card${card === "FIN" ? " is-fin" : ""}`} aria-live="polite">
              <span>{card}</span>
            </div>
          )}
          {toast && <span className="pn-toast">{toast}</span>}
        </div>

        {dialog && (
          <div className={`pn-dialog${speaker ? "" : " is-narration"}`} onClick={phase !== "write" ? next : undefined}>
            {speaker && <span className={`pn-name is-${speaker.toLowerCase()}`}>{speaker === "TEA" ? "Tea" : "Kuro"}</span>}
            <p aria-live="polite">
              {shown}
              {phase !== "write" && finished && text && <span className="pn-more">▼</span>}
            </p>
            {phase === "write" && finished && (
              <form className="pn-write" onSubmit={write}>
                <label htmlFor="pn-name">Write in the notebook</label>
                <div>
                  <input
                    id="pn-name"
                    value={typed}
                    maxLength={30}
                    autoComplete="off"
                    onChange={(e) => setTyped(e.target.value)}
                    placeholder="e.g. Mondays"
                    autoFocus
                  />
                  <button className="pn-btn" type="submit" disabled={!typed.trim()}>
                    Write ✎
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
        {phase === "banish" && (
          <div className="pn-dialog is-narration">
            <p>
              Writing<span className="pn-dots">...</span>
            </p>
          </div>
        )}

        <section className="pn-shelf" aria-label="Things that vanished">
          <h2>Vanished</h2>
          <ul>
            {ITEMS.map((it) => {
              const got = save.got.includes(it.id);
              return (
                <li key={it.id} className={got ? "is-got" : ""} title={got ? it.name : `Hint: starts with "${it.name[0]}"`}>
                  <span aria-hidden="true">{got ? it.emoji : "?"}</span>
                  <span className="sr-only">{got ? `${it.name}, gone` : "Not yet"}</span>
                </li>
              );
            })}
            {save.extra.map((x) => (
              <li key={x.name} className="is-got is-extra" title={x.name}>
                <span aria-hidden="true">{x.emoji === "📦" ? emojiFor(x.name) : x.emoji}</span>
                <span className="sr-only">{`${x.name}, gone`}</span>
              </li>
            ))}
          </ul>
          <p className="pn-help">
            Stuck? Hover a <b>?</b> for a hint. Catch falling bubble tea for Kuro: {SECRET_AT} unlocks a secret. Enter or a click moves the story on.
            {save.apples >= SECRET_AT && (
              <>
                {" "}
                <button className="pn-reset" onClick={() => setPage(true)}>
                  📜 Kuro's Page
                </button>
              </>
            )}
            {(save.got.length > 0 || save.extra.length > 0 || save.apples > 0) && (
              <>
                {" "}
                <button className="pn-reset" onClick={reset}>
                  Reset save
                </button>
              </>
            )}
          </p>
        </section>
      </div>
    </div>
  );
};

export default TeaNotebook;
