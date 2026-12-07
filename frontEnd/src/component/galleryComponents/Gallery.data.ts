// Current Adventure page: every image placed in src/assets/gallery/ is hung automatically.
// Add an entry below (keyed by the file name) to give a piece its wall label.
// Pieces are shown in the order listed here; unlisted files go at the end.

export type ArtLabel = {
  title: string;
  medium?: string; // e.g. "Watercolor on paper", "Digital", "Photograph"
  year?: string;
  place?: string; // where it was made or taken
  note?: string; // a sentence or two about the piece
  frame?: "wood" | "black" | "white" | "gold";
  scan?: RobotScan; // show the piece through the animated robot-vision scanner
};

// Boxes are percentages of the photo: [left, top, width, height]
export type Detection = { label: string; detail: string; box: [number, number, number, number] };
export type RobotScan = {
  unit: string;
  detections: Detection[];
  log: string[];
  reveal?: "beam" | "ripple"; // beam sweeps top to bottom; ripple spreads out from `origin`
  origin?: [number, number]; // ripple center, % of the photo [x, y]
};

export const EXHIBITION = {
  kicker: "Now exploring",
  title: "Current Adventure",
  subtitle: "Where I have been lately and what caught my eye.",
};

export const LABELS: Record<string, ArtLabel> = {
  "robotic.jpg": {
    title: "Robotic",
    medium: "Photograph",
    year: "October 11, 2026",
    place: "Gentle Monster flagship store, Seoul, Korea",
    note: "Peace sign for the giant robot.",
    frame: "black",
    scan: {
      unit: "ROBOT-VISION v2.7",
      detections: [
        { label: "GIANT ROBOT", detail: "size: very · status: friendly", box: [19, 21, 67, 57] },
        { label: "HUMAN · TEA", detail: "mood: adventurous", box: [34, 43, 34, 49] },
        { label: "✌ PEACE SIGN", detail: "threat level: 0", box: [33, 48.5, 7, 5] },
      ],
      log: ["> location: gentle monster flagship, seoul", "> 2 lifeforms found", "> peace detected. hello, human ✌"],
    },
  },
  "sand-robot.jpg": {
    title: "Zen Machine",
    medium: "Photograph",
    year: "August 21, 2026",
    place: "New York, NY",
    note: "Sitting still while a robot arm rakes slow circles into the sand.",
    frame: "white",
    scan: {
      unit: "ROBOT-VISION v2.7",
      reveal: "ripple",
      origin: [69, 55],
      detections: [
        { label: "ROBOT ARM", detail: "task: drawing circles", box: [62, 35, 37, 28] },
        { label: "HUMAN · TEA", detail: "status: mesmerized", box: [25, 46, 39, 53] },
      ],
      log: ["> location: new york, ny", "> pattern: ripples · loops: ∞", "> human is watching. keep raking."],
    },
  },
  // "sunset-sketch.jpg": {
  //   title: "Sunset Over the Willamette",
  //   medium: "Watercolor on paper",
  //   year: "2025",
  //   note: "Painted from the riverbank after work.",
  //   frame: "wood",
  // },
};
