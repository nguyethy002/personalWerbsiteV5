import { useEffect, useRef } from "react";
import type { TapeState } from "./useTape";

// A little 3D-cartoon me who reads the book out loud while the cassette plays.
// Soft round shading, glossy eyes, round glasses. Her mouth follows the
// loudness of the actual recording, so she lip-syncs to my voice.

type Props = {
  state: TapeState;
  color: string;
  level: () => number | null;
};

const SKIN = { hi: "#ffe6d4", mid: "#f6c7a8", lo: "#dc9478" };

const Reader = ({ state, color, level }: Props) => {
  const live = useRef({ state, level });
  live.current = { state, level };

  const root = useRef<SVGGElement>(null);
  const body = useRef<SVGGElement>(null);
  const head = useRef<SVGGElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const irises = useRef<SVGGElement>(null);
  const happy = useRef<SVGGElement>(null);
  const brows = useRef<SVGGElement>(null);
  const mouth = useRef<SVGEllipseElement>(null);
  const tongue = useRef<SVGEllipseElement>(null);
  const smile = useRef<SVGPathElement>(null);
  const book = useRef<SVGGElement>(null);
  const page = useRef<SVGPathElement>(null);
  const sparks = useRef<SVGGElement>(null);

  useEffect(() => {
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const t0 = performance.now();
    let raf = 0;
    let open = 0; // smoothed mouth opening
    let blinkAt = 1.5;
    let glanceAt = 4;
    let flipAt = 3;
    let doneAt = -9;
    let last: TapeState = live.current.state;
    const set = (el: Element | null, a: string, v: string | number) => el?.setAttribute(a, String(v));

    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      const { state: st, level: lv } = live.current;
      if (st === "done" && last !== "done") doneAt = t;
      last = st;
      const reading = st === "playing";
      const cheer = t - doneAt < 2.6; // just finished: happy hop
      const pop = Math.min(1, t / 0.55); // spring in when the book is picked

      // squash and stretch pop-in, then gentle breathing
      const spring = calm ? 1 : 1 - Math.exp(-7 * pop) * Math.cos(pop * 11);
      const hop = cheer && !calm ? Math.abs(Math.sin((t - doneAt) * 7)) * Math.max(0, 1 - (t - doneAt) / 2.2) * 10 : 0;
      const breath = calm ? 0 : Math.sin(t * 2.2) * 0.012;
      set(root.current, "transform", `translate(100 226) scale(${spring * (1 - breath)} ${spring * (1 + breath)}) translate(-100 ${-226 - hop})`);
      set(body.current, "transform", `rotate(${calm ? 0 : Math.sin(t * 1.1) * 1.2} 100 226)`);

      // mouth: real loudness when we have it, otherwise a soft flap
      const m = lv();
      let want = 0;
      if (reading) want = m ?? Math.max(0, Math.sin(t * 17) * 0.5 + Math.sin(t * 6.3) * 0.35);
      open += (want - open) * (want > open ? 0.55 : 0.25);
      const o = Math.max(0, Math.min(1, open * 1.6));
      set(mouth.current, "rx", 5 + o * 4);
      set(mouth.current, "ry", 0.6 + o * 8);
      set(mouth.current, "opacity", o > 0.04 ? 1 : 0);
      set(tongue.current, "cy", 140 + o * 5);
      set(tongue.current, "opacity", o > 0.25 ? 1 : 0);
      set(smile.current, "opacity", o > 0.04 ? 0 : 1);

      // glance up at you now and then while reading
      if (t > glanceAt + 1.1) glanceAt = t + 4 + Math.random() * 4;
      const glancing = reading && t > glanceAt && t < glanceAt + 1.1;
      const lookDown = reading && !glancing;
      const gy = lookDown ? 5 : -1;
      const gx = lookDown ? Math.sin(t * 1.7) * 3 : 0; // eyes follow the lines
      set(irises.current, "transform", `translate(${gx} ${gy})`);
      set(brows.current, "transform", `translate(0 ${glancing || cheer ? -4 : lookDown ? 1 : 0})`);

      // head: tips down to read, nods a little with my voice
      const nod = calm ? 0 : o * 2.5;
      const tilt = calm ? 0 : lookDown ? -4 + Math.sin(t * 0.9) * 2 : st === "paused" ? 8 : Math.sin(t * 0.8) * 3;
      set(head.current, "transform", `translate(0 ${lookDown ? 3 + nod : 0}) rotate(${tilt + (cheer ? Math.sin(t * 9) * 4 : 0)} 100 150)`);

      // blink (with a little squash), or ^ ^ eyes when happy
      if (t > blinkAt + 0.14) blinkAt = t + 2.2 + Math.random() * 3;
      const b = t > blinkAt ? Math.sin(((t - blinkAt) / 0.14) * Math.PI) : 0;
      const shut = cheer ? 1 : b;
      set(eyes.current, "transform", `translate(0 108) scale(1 ${Math.max(0.06, 1 - shut)}) translate(0 -108)`);
      set(eyes.current, "opacity", cheer ? 0 : 1);
      set(happy.current, "opacity", cheer ? 1 : 0);

      // the book lifts to read; a page turns every few seconds
      set(book.current, "transform", `translate(0 ${reading ? -6 : 0}) rotate(${reading ? Math.sin(t * 1.3) * 1.5 : 0} 100 200)`);
      if (reading && t > flipAt + 0.7) flipAt = t + 3.5 + Math.random() * 2;
      const f = reading && t > flipAt ? (t - flipAt) / 0.7 : -1;
      if (f >= 0 && f <= 1 && !calm) {
        const sx = Math.cos(f * Math.PI); // right page swings over the spine
        set(page.current, "transform", `translate(100 0) scale(${sx} 1) translate(-100 ${-Math.sin(f * Math.PI) * 8})`);
        set(page.current, "opacity", 1);
      } else set(page.current, "opacity", 0);

      // sparkles when the tape finishes
      const s = (t - doneAt) / 2.6;
      set(sparks.current, "opacity", s >= 0 && s < 1 ? Math.sin(s * Math.PI) : 0);
      set(sparks.current, "transform", `translate(0 ${-s * 14})`);

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const eye = (cx: number) => (
    <g>
      <ellipse cx={cx} cy={108} rx={13} ry={15.5} fill="url(#rd-sclera)" />
      <g ref={cx < 100 ? irises : undefined}>
        <circle cx={cx} cy={109} r={10} fill="url(#rd-iris)" />
        <circle cx={cx} cy={109} r={5} fill="#1f120c" />
        <circle cx={cx - 4} cy={104.5} r={3.6} fill="#fff" />
        <circle cx={cx + 3.5} cy={113} r={1.6} fill="#fff" opacity={0.85} />
      </g>
    </g>
  );

  return (
    <svg className="bk-reader" viewBox="0 0 200 236" role="img" aria-label="A little cartoon Tea reading the book out loud">
      <defs>
        <radialGradient id="rd-skin" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor={SKIN.hi} />
          <stop offset="0.55" stopColor={SKIN.mid} />
          <stop offset="1" stopColor={SKIN.lo} />
        </radialGradient>
        <radialGradient id="rd-hand" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={SKIN.hi} />
          <stop offset="1" stopColor={SKIN.lo} />
        </radialGradient>
        <radialGradient id="rd-hair" cx="0.4" cy="0.2" r="0.9">
          <stop offset="0" stopColor="#5a3a2c" />
          <stop offset="0.6" stopColor="#2e1c15" />
          <stop offset="1" stopColor="#170d09" />
        </radialGradient>
        <radialGradient id="rd-sweater" cx="0.4" cy="0.15" r="0.95">
          <stop offset="0" stopColor="#7fb98a" />
          <stop offset="0.6" stopColor="#3f7d4e" />
          <stop offset="1" stopColor="#24502f" />
        </radialGradient>
        <radialGradient id="rd-iris" cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#c98a4f" />
          <stop offset="0.6" stopColor="#7a4523" />
          <stop offset="1" stopColor="#3b1f10" />
        </radialGradient>
        <linearGradient id="rd-sclera" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9d2cf" />
          <stop offset="0.35" stopColor="#fff" />
        </linearGradient>
        <radialGradient id="rd-blush" r="0.5">
          <stop offset="0" stopColor="#ff8f8f" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff8f8f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rd-lens" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#bfe3ff" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="rd-jaw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#b55a45" stopOpacity="0" />
          <stop offset="1" stopColor="#b55a45" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id="rd-cover" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id="rd-ground" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx={100} cy={228} rx={70} ry={9} fill="url(#rd-ground)" />

      <g ref={root}>
        <g ref={body}>
          {/* sweater and collar */}
          <path d="M44 232C44 182 64 160 100 160S156 182 156 232Z" fill="url(#rd-sweater)" />
          <path d="M84 162L100 178 116 162Q100 156 84 162Z" fill="#fbf4e6" />
          <rect x={92} y={140} width={16} height={24} rx={6} fill={SKIN.lo} />

          {/* head */}
          <g ref={head}>
            <path d="M34 104C30 52 62 26 100 26S170 52 166 104L168 150Q156 162 142 152L58 152Q44 162 32 150Z" fill="url(#rd-hair)" />
            <circle cx={38} cy={112} r={10} fill="url(#rd-hand)" />
            <circle cx={162} cy={112} r={10} fill="url(#rd-hand)" />
            <ellipse cx={100} cy={106} rx={62} ry={57} fill="url(#rd-skin)" />
            <ellipse cx={100} cy={106} rx={62} ry={57} fill="url(#rd-jaw)" />
            <ellipse cx={64} cy={126} rx={13} ry={8} fill="url(#rd-blush)" />
            <ellipse cx={136} cy={126} rx={13} ry={8} fill="url(#rd-blush)" />

            <g ref={eyes}>
              {eye(74)}
              {eye(126)}
            </g>
            <g ref={happy} opacity={0} fill="none" stroke="#2a1810" strokeWidth={4} strokeLinecap="round">
              <path d="M63 111Q74 99 85 111" />
              <path d="M115 111Q126 99 137 111" />
            </g>
            <g ref={brows} fill="none" stroke="#2e1c15" strokeWidth={3.4} strokeLinecap="round">
              <path d="M62 86Q73 81 84 85" />
              <path d="M116 85Q127 81 138 86" />
            </g>

            {/* round glasses */}
            <g fill="url(#rd-lens)" stroke="#4a2f22" strokeWidth={2.6}>
              <circle cx={74} cy={108} r={20} />
              <circle cx={126} cy={108} r={20} />
              <path d="M94 106Q100 102 106 106" fill="none" />
            </g>
            <path d="M62 98L70 92M114 98L122 92" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.7} />

            <path d="M97 124Q100 127 103 124" fill="none" stroke="#c47a62" strokeWidth={2.2} strokeLinecap="round" />
            <ellipse cx={100} cy={121} rx={2.2} ry={1.4} fill="#fff" opacity={0.5} />

            {/* mouth */}
            <path ref={smile} d="M91 136Q100 144 109 136" fill="none" stroke="#8a3a3a" strokeWidth={3} strokeLinecap="round" />
            <clipPath id="rd-mouth-clip">
              <ellipse cx={100} cy={138} rx={9} ry={9} />
            </clipPath>
            <ellipse ref={mouth} cx={100} cy={138} rx={5} ry={1} fill="#5e1f2b" opacity={0} />
            <ellipse ref={tongue} cx={100} cy={142} rx={5} ry={3} fill="#e8737e" opacity={0} clipPath="url(#rd-mouth-clip)" />

            {/* bangs with a glossy band, and a little leaf clip */}
            <path d="M36 100C34 56 64 34 100 34S166 56 164 100C154 84 142 72 130 68 124 80 112 86 98 82 92 74 82 68 72 72 58 78 46 88 36 100Z" fill="url(#rd-hair)" />
            <path d="M56 60Q100 36 144 60" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.18} />
            <ellipse cx={142} cy={64} rx={9} ry={5} transform="rotate(-35 142 64)" fill="#6fb46a" />
            <path d="M136 69L148 59" stroke="#3f7d3a" strokeWidth={1.6} />
          </g>

          {/* arms holding the book */}
          <g ref={book}>
            <path d="M52 196Q44 176 60 168L70 172Q62 182 66 196Z" fill="url(#rd-sweater)" />
            <path d="M148 196Q156 176 140 168L130 172Q138 182 134 196Z" fill="url(#rd-sweater)" />
            <path d="M58 176L100 182 142 176 142 182 100 188 58 182Z" fill="#f7efe0" />
            <path ref={page} d="M100 182L142 176Q132 168 100 172Z" fill="#fffaf0" stroke="#d9c7a8" strokeWidth={0.8} opacity={0} />
            <path d="M54 182L100 188 146 182 146 220Q100 230 54 220Z" fill={color} />
            <path d="M54 182L100 188 146 182 146 220Q100 230 54 220Z" fill="url(#rd-cover)" />
            <path d="M100 188V226" stroke="#000" strokeOpacity={0.25} strokeWidth={2} />
            <circle cx={60} cy={200} r={9} fill="url(#rd-hand)" />
            <circle cx={140} cy={200} r={9} fill="url(#rd-hand)" />
          </g>
        </g>

        <g ref={sparks} opacity={0} fill="#f5c469">
          <path d="M34 60l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
          <path d="M168 48l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z" />
          <path d="M160 140l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
        </g>
      </g>
    </svg>
  );
};

export default Reader;
