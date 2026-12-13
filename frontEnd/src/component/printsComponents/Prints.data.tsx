import type { ReactNode } from "react";
import cameraCase from "../../assets/prints/camera_case.webp";
import cameraKitVideo from "../../assets/prints/camera_kit.mp4";
import cameraKitPoster from "../../assets/prints/camera_kit_poster.webp";
import cascadeWallet from "../../assets/prints/cascade_wallet.webp";
import slimHolder from "../../assets/prints/slim_holder.webp";
import cassetteHolder from "../../assets/prints/cassette_holder.webp";
import cremeLid from "../../assets/prints/creme_lid_top.webp";
import gauge from "../../assets/prints/gauge.webp";

export type PrintEntry = {
  id: string;
  short: string; // label in the contents strip
  title: string;
  image: { src: string; alt: string; width: number; height: number; caption: string };
  body: ReactNode[];
  specs: [string, string][];
  note?: ReactNode;
  video?: { src: string; poster: string; label: string; width: number; height: number; caption: string };
};

export const PRINTS: PrintEntry[] = [
  {
    id: "camera-box",
    short: "Camera kit case",
    title: "A camera kit case, CD and all",
    image: {
      src: cameraCase,
      alt: "Camera kit case shown locked with two black latches, and open with the small CAMERA KIT box in front, cables behind and the CD in a pocket under the lid",
      width: 2000,
      height: 760,
      caption: "Locked (left) and open (right): small box in front, cables behind, CD in the lid.",
    },
    body: [
      <>
        I dug out my old Sony Cyber-shot DSC-W350 and wanted everything for it in one place. First I designed a small
        box around the real measurements: a raised lane so the camera sits near the top, a lane for the BC-CSN charger,
        one for the cable and strap, and <strong>CAMERA KIT</strong> on the lid.
      </>,
      "Then I wanted the software CD in there too, all in one box. So I built a bigger case around the small box I'd already printed. The small box sits in front, cables go in a bin behind it, and the CD rides in a pocket under the lid, held by four corner tabs that never touch the disc. Three snap clips and two flip-up latches keep it shut.",
    ],
    specs: [
      ["Case", "176 × 171 mm"],
      ["Cable bin", "172 × 57 × 54 mm"],
      ["CD pocket", "128 × 128 mm"],
      ["Closes with", "3 clips + 2 latches"],
    ],
    note: "Three plates, no supports, no glue: latches (~25 min), tray (~5 h) and lid (~3 h), about 190–240 g of PLA.",
    video: {
      src: cameraKitVideo,
      poster: cameraKitPoster,
      label: "Video: Tea opens the printed camera kit case, shows the CD held in the lid, the cables and the small CAMERA KIT box, then closes it again",
      width: 1080,
      height: 720,
      caption: "The tour, filmed in Photo Booth: CD in the lid, cables behind, the small box in front, then latched shut again.",
    },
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
  {
    id: "gauge",
    short: "Distance gauge",
    title: "A case for my Arduino distance gauge",
    image: {
      src: gauge,
      alt: "Three views of a blue enclosure with a grey semicircle dial reading 5 to 50 cm, a red needle, and two round sensor holes in the front",
      width: 2700,
      height: 760,
      caption: "Front, back and inside: the dial, the servo mount, and the pockets for the Arduino and breadboard.",
    },
    body: [
      "For a hardware challenge in my OMSCS class, I built a distance gauge: an ultrasonic sensor measures how far away something is, a Kalman filter smooths the reading, and a servo swings a needle across a dial. It worked, but it was a pile of wires, so I designed a proper enclosure for it.",
      "The box holds the UNO, the breadboard and the HC-SR04, whose two sensors look out through round holes in the front. The lid has the dial built in. It reads 5 to 50 cm, the same range as the Arduino code, and the SG90 servo mounts behind it so the needle pivots right at the center.",
    ],
    specs: [
      ["Box", "172 × 130 mm"],
      ["Parts", "Box, dial lid, needle"],
      ["Dial range", "5–50 cm"],
      ["Supports", "None"],
    ],
    note: "Print the 25-minute fit test first. It checks that the sensor lines up with the holes and that the servo slides in, before you spend 11 hours on the real parts.",
  },
];
