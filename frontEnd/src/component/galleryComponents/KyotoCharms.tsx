import { useState } from "react";

// Japanese lucky charms for the Kyoto page,:
// omamori pouches that hang under the title, a one-line charm between scenes,
// and an omikuji fortune to draw at the end.

// ---------- Omamori (charm pouches) ----------
const OMAMORI = [
  {
    kanji: "学",
    color: "#c0392b",
    band: "#f5c542",
    label: "Omamori for study",
  },
  { kanji: "恋", color: "#e88fb0", band: "#fff1f6", label: "Omamori for love" },
  {
    kanji: "健",
    color: "#2f7d5b",
    band: "#f5c542",
    label: "Omamori for health",
  },
];

const Omamori = ({
  kanji,
  color,
  band,
  label,
  string,
}: (typeof OMAMORI)[number] & { string: number }) => (
  <svg
    className="kyo-omamori"
    viewBox={`0 0 40 ${string + 64}`}
    width="40"
    height={string + 64}
    role="img"
    aria-label={label}
  >
    <title>{label}</title>
    <line
      x1="20"
      y1="0"
      x2="20"
      y2={string}
      stroke="#f7e7c6"
      strokeWidth="1.5"
    />
    <g transform={`translate(0 ${string})`}>
      <path d="M14 2 Q20 -4 26 2 Q20 6 14 2Z" fill={color} />
      <circle cx="20" cy="4" r="2.6" fill={band} />
      <rect x="6" y="6" width="28" height="52" rx="4" fill={color} />
      <path
        d="M6 10 L20 18 L34 10"
        fill="none"
        stroke={band}
        strokeWidth="1.5"
      />
      <rect
        x="10"
        y="22"
        width="20"
        height="28"
        rx="2"
        fill={band}
        opacity="0.95"
      />
      <text
        x="20"
        y="42"
        textAnchor="middle"
        fontSize="15"
        fill={color}
        fontFamily="'Noto Serif JP', serif"
      >
        {kanji}
      </text>
    </g>
  </svg>
);

export const OmamoriRow = () => (
  <div className="kyo-omamori-row">
    {OMAMORI.map((o, i) => (
      <Omamori key={o.kanji} {...o} string={[28, 46, 34][i]} />
    ))}
  </div>
);

// ---------- Charms between scenes: one quiet line each ----------
const CHARMS = [
  {
    name: "maneki-neko",
    jp: "招き猫",
    note: "the beckoning cat waves good fortune in",
  },
  {
    name: "daruma",
    jp: "達磨",
    note: "paint one eye for a wish, the other when it comes true",
  },
  {
    name: "ema",
    jp: "絵馬",
    note: "a wooden plaque you write your wish on and leave at a shrine",
  },
  {
    name: "teru teru bōzu",
    jp: "てるてる坊主",
    note: "hang it in the window to wish for a sunny day",
  },
];

export const Charm = ({ index }: { index: number }) => {
  const { name, jp, note } = CHARMS[index % CHARMS.length];
  return (
    <p className="kyo-charm">
      <span className="kyo-charm-jp" lang="ja">
        {jp}
      </span>
      <span className="kyo-charm-name">{name}</span>
      <span className="kyo-charm-note">{note}</span>
    </p>
  );
};

// ---------- Omikuji (fortune slip) ----------
const FORTUNES = [
  {
    kanji: "大吉",
    reading: "daikichi",
    meaning: "great blessing",
    line: "a perfect matcha is in your near future.",
    weight: 2,
  },
  {
    kanji: "中吉",
    reading: "chūkichi",
    meaning: "middle blessing",
    line: "the path through the bamboo is clear. keep walking.",
    weight: 3,
  },
  {
    kanji: "小吉",
    reading: "shōkichi",
    meaning: "small blessing",
    line: "small luck, like getting the last cat ice cream.",
    weight: 3,
  },
  {
    kanji: "吉",
    reading: "kichi",
    meaning: "blessing",
    line: "good things arrive at golden hour. wait for it.",
    weight: 3,
  },
  {
    kanji: "末吉",
    reading: "suekichi",
    meaning: "future blessing",
    line: "your luck is still on the train. it's coming.",
    weight: 2,
  },
  {
    kanji: "凶",
    reading: "kyō",
    meaning: "bad luck",
    line: "tie this one to the tree and leave it in kyoto, like everyone does.",
    weight: 1,
  },
];

const draw = () => {
  const total = FORTUNES.reduce((n, f) => n + f.weight, 0);
  let r = Math.random() * total;
  return FORTUNES.find((f) => (r -= f.weight) < 0) ?? FORTUNES[0];
};

export const Omikuji = () => {
  const [fortune, setFortune] = useState<(typeof FORTUNES)[number] | null>(
    null,
  );
  const [shaking, setShaking] = useState(false);

  const pull = () => {
    if (shaking) return;
    setShaking(true);
    setFortune(null);
    window.setTimeout(() => {
      setFortune(draw());
      setShaking(false);
    }, 900);
  };

  return (
    <div className="kyo-omikuji">
      <button
        type="button"
        className={`kyo-omikuji-box${shaking ? " shaking" : ""}`}
        onClick={pull}
      >
        <span className="kyo-omikuji-label" aria-hidden="true">
          御神籤
        </span>
        <span>{fortune ? "draw again" : "draw a fortune"}</span>
      </button>
      <div className="kyo-omikuji-result" aria-live="polite">
        {fortune && (
          <div
            className={`kyo-slip${fortune.reading === "kyō" ? " kyo-slip-bad" : ""}`}
          >
            <span className="kyo-slip-kanji">{fortune.kanji}</span>
            <span className="kyo-slip-meaning">
              {fortune.reading} · {fortune.meaning}
            </span>
            <span className="kyo-slip-line">{fortune.line}</span>
          </div>
        )}
      </div>
    </div>
  );
};
