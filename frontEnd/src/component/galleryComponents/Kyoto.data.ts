// Kyoto adventure page (/adventure/kyoto).
// Scenes play top to bottom; the sky drifts from magic hour to twilight as you scroll.
// Captions are placeholders: rewrite them in your own words.
import river from "../../assets/kyoto/river.jpg";
import field from "../../assets/kyoto/field.jpg";
import bamboo from "../../assets/kyoto/bamboo.jpg";
import tree from "../../assets/kyoto/tree.jpg";
import treeTwo from "../../assets/kyoto/tree-2.jpg";
import temple from "../../assets/kyoto/temple.jpg";
import profile from "../../assets/kyoto/profile.jpg";
import gate from "../../assets/kyoto/gate.jpg";
import garden from "../../assets/kyoto/garden.jpg";
import pinwheels from "../../assets/kyoto/pinwheels.jpg";
import riverside from "../../assets/kyoto/riverside.jpg";
import lunch from "../../assets/kyoto/lunch.jpg";
import matcha from "../../assets/kyoto/matcha.jpg";
import tanuki from "../../assets/kyoto/tanuki.jpg";

export type KyotoScene = {
  src: string;
  jp: string; // vertical title
  place: string;
  line: string; // caption, like a film subtitle
  focus?: string; // CSS object-position for the crop, e.g. "20% 50%"
  wide?: boolean; // landscape photo, shown wide at 4:3
  pair?: { src: string; focus?: string }; // a second photo shown beside it
};

export const KYOTO = {
  kicker: "Now exploring",
  title: "Tasogare",
  jp: "黄昏",
  subtitle:
    "Kyoto, October 2025. The hour when the sky can't decide what color it is.",
  end: "the sky finally decided. good night, kyoto.",
};

export const HERO: KyotoScene = {
  src: river,
  jp: "京都",
  place: "arashiyama",
  line: "found a rock by the river and let the clouds do the rest.",
  focus: "60% 50%",
};

// The page's rhythm: tall single photos, wide landscapes and side-by-side pairs
export const SCENES: KyotoScene[] = [
  {
    src: field,
    jp: "空",
    place: "the field",
    line: "the sky here does more than the sky at home.",
    wide: true,
  },
  {
    src: bamboo,
    jp: "竹林",
    place: "bamboo grove",
    line: "the bamboo is louder than you think when the wind comes.",
  },
  {
    src: tree,
    pair: { src: treeTwo },
    jp: "木",
    place: "temple garden",
    line: "said hi to a very old tree. it said hi back. probably.",
  },
  { src: temple, jp: "寺", place: "temple", line: "quiet steps, loud sky." },
  {
    src: garden,
    jp: "庭",
    place: "side street",
    line: "someone's garden, someone's whole world.",
    wide: true,
  },
  {
    src: gate,
    pair: { src: profile },
    jp: "門",
    place: "temple gate",
    line: "every gate is a little doorway into somewhere older.",
  },
  {
    src: pinwheels,
    jp: "風車",
    place: "pinwheel wall",
    line: "a wall of pinwheels, waiting for wind.",
  },
  {
    src: riverside,
    jp: "川",
    place: "riverside path",
    line: "walked along the water until the light turned gold.",
  },
  {
    src: lunch,
    jp: "和食",
    place: "lunch",
    line: "twelve tiny dishes. no notes.",
    wide: true,
  },
  // matcha is cropped to leave out a passer-by
  {
    src: matcha,
    focus: "15% 50%",
    pair: { src: tanuki },
    jp: "抹茶",
    place: "matcha & a tanuki",
    line: "tea, for tea. he guards the shop. i guard my matcha.",
  },
];
