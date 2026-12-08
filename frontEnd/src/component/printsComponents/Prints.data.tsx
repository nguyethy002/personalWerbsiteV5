import type { ReactNode } from "react";
import cameraBox from "../../assets/prints/camera_box.webp";
import cascadeWallet from "../../assets/prints/cascade_wallet.webp";
import slimHolder from "../../assets/prints/slim_holder.webp";
import cassetteHolder from "../../assets/prints/cassette_holder.webp";
import cremeLid from "../../assets/prints/creme_lid_top.webp";

export type PrintEntry = {
  id: string;
  short: string; // label in the contents strip
  title: string;
  image: { src: string; alt: string; width: number; height: number; caption: string };
  body: ReactNode[];
  specs: [string, string][];
  note?: ReactNode;
};

export const PRINTS: PrintEntry[] = [
  {
    id: "camera-box",
    short: "Camera box",
    title: "A home for my old Sony camera",
    image: {
      src: cameraBox,
      alt: "Rendered camera storage box: a dark grey divided base and a red lid with CAMERA KIT on top",
      width: 1200,
      height: 800,
      caption: "Base and lid, rendered from the print files.",
    },
    body: [
      "I dug out my old Sony Cyber-shot DSC-W350 and wanted everything for it in one place: the camera, the BC-CSN charger, the cable, power cord and wrist strap. So I designed a box around the real measurements of each piece.",
      <>
        The camera gets its own lane with a raised floor, so it sits near the top and is easy to grab. Finger scoops
        are cut into the dividers on either side of it. The charger and cables get the other two lanes, and the lid has{" "}
        <strong>CAMERA KIT</strong> on top.
      </>,
    ],
    specs: [
      ["Base", "163 × 99 × 30 mm"],
      ["Lid", "8.4 mm tall"],
      ["Compartments", "3 lanes"],
      ["Supports", "None"],
    ],
    note: "I almost added a pocket for the software CD that came with it, then realized it doesn't even run on a Mac. Plain lid it is.",
  },
  {
    id: "cascade-wallet",
    short: "Cascade wallet",
    title: "My name on the Cascade wallet",
    image: {
      src: cascadeWallet,
      alt: "Rendered card wallet with a red 茶 stamp, TEA NGUYEN lettering and a band of wave pattern on the front",
      width: 900,
      height: 1000,
      caption: "The 2-color version: cream wallet, red art.",
    },
    body: [
      "The Cascade card wallet is one of the most-printed wallets out there. It prints in one piece with the mechanism already built in, and when you push, your cards fan up in a cascade. I wanted my own mark on it without breaking anything.",
      <>
        I added a 茶 (tea) stamp, <strong>TEA NGUYEN</strong>, and a band of seigaiha waves, all raised on the flat front
        face. The art stays at least a millimeter away from every slit and moving part, and the wallet ends up no thicker
        than the original.
      </>,
    ],
    specs: [
      ["Holds", "5 cards"],
      ["Art height", "0.6 mm raised"],
      ["Versions", "1-color, 2-color"],
      ["Material", "PETG"],
    ],
    note: "Tip: the 1-color file is the better overnight print. The wallet prints standing up, so the 2-color one swaps filament on about 135 layers.",
  },
  {
    id: "slim-holder",
    short: "Slim holder",
    title: "The everyday slim holder",
    image: {
      src: slimHolder,
      alt: "Rendered slim black card holder with red TEA NGUYEN lettering and a 茶 seal",
      width: 1200,
      height: 850,
      caption: "Black body, red lettering, multicolor print.",
    },
    body: [
      "A thin, angular sleeve with a thumb notch at the top to push cards out, printed in black with my 茶 seal and name in red.",
      "It's the simplest of the three card holders to print: no moving parts, no hardware, and it's done in one session. It's the one I'd hand to someone who wants a first personalized print.",
    ],
    specs: [
      ["Colors", "Black + red"],
      ["Hardware", "None"],
      ["Style", "Slim sleeve"],
    ],
  },
  {
    id: "cassette-holder",
    short: "Cassette holder",
    title: "A retro cassette that pops out cards",
    image: {
      src: cassetteHolder,
      alt: "Two faceplates of a cassette-tape card holder: one with a large 茶 seal, the other with TEA NGUYEN and a wave pattern",
      width: 1600,
      height: 700,
      caption: "Both faces: the 茶 seal on one side, name and waves on the other.",
    },
    body: [
      "This one looks like an old cassette tape, and the cards pop out of the top when you squeeze it. I redesigned both faceplates in the same red-and-cream tea style as the others: the seal by itself on one side, my name over the waves on the other.",
      "It's the most involved build here. It needs a pair of printed spring clips and a little hardware to put together.",
    ],
    specs: [
      ["Magnets", "2 × 4×2 mm"],
      ["Screws", "2 × M2.5×6"],
      ["Spring clips", "1 pair (R + L)"],
    ],
    note: "The clips come in tight (H), medium (M) and loose (L). Start with M. Go to L if it's hard to open, or H if cards slide around.",
  },
  {
    id: "creme-lid",
    short: "Crème brûlée lid",
    title: "A lid you can actually get off",
    image: {
      src: cremeLid,
      alt: "Rendered round jar lid with a flat rectangular pull tab on one side",
      width: 1200,
      height: 800,
      caption: "The lid with its pull tab, printed rim-up.",
    },
    body: [
      "Costco's crème brûlée comes in little glass jars, so I printed lids to reuse them. The first two prints wouldn't fit at all. Even after I sized it up, the lid fit so tightly I couldn't get it back off.",
      "The fix was two looser fits, one with a light snap and one with no snap at all, plus a flat pull tab on the side so you have something to grab. It's a friction-fit cover, not an airtight seal, which is fine for keeping things covered in the fridge.",
    ],
    specs: [
      ["Diameter", "78.8 mm"],
      ["Height", "7.8 mm"],
      ["Fits", "Light snap, no snap"],
      ["Material", "PLA"],
    ],
    note: "Before printing a whole lid, cut off the bottom 4–5 mm in the slicer and print just that ring. It takes about 10 minutes and tells you right away if the fit is right.",
  },
];
