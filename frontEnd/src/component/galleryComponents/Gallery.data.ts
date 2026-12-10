// Current Adventure page: every image placed in src/assets/gallery/ is hung automatically.
// Add an entry below (keyed by the file name) to give a piece its wall label.
// A video with the same name as an image (cello.jpg + cello.mp4) plays in its place.
// Pieces are shown in the order listed here; unlisted files go at the end.

export type ArtLabel = {
  title: string;
  medium?: string; // e.g. "Watercolor on paper", "Digital", "Photograph"
  year?: string;
  place?: string; // where it was made or taken
  note?: string; // a sentence or two about the piece
  frame?: "wood" | "black" | "white" | "gold";
  focus?: [number, number]; // which part to keep when the frame crops it, % [x, y] (default center)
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
  direct?: Direction; // looping "I give an order, the robot obeys" scene after the scan
};

// All points are % of the photo [x, y]
export type Direction = {
  cmd: string; // what I say
  reply: string; // what the robot answers
  from: [number, number]; // where the order comes from (my hand / head)
  to: [number, number]; // where it lands on the robot
  cmdAt: [number, number]; // top-left of my speech bubble
  replyAt: [number, number]; // top-left of the robot's speech bubble
  part: { clip: string; origin: [number, number]; motion: "nod" | "sweep" }; // the bit of robot that moves
  sand?: [number, number]; // draw fresh sand rings here while it moves
};

export const EXHIBITION = {
  kicker: "Now exploring",
  title: "Current Adventure",
  subtitle: "Where I have been lately and what caught my eye.",
};

export const LABELS: Record<string, ArtLabel> = {
  "robot-director.jpg": {
    title: "The Conductor",
    medium: "Video",
    year: "August 21, 2026",
    place: "New York, NY",
    note: "I wave my hands, and two robot arms play the cello.",
    frame: "black",
    focus: [50, 62],
    scan: {
      unit: "ROBOT-VISION v2.7",
      detections: [
        { label: "ROBOT DUO", detail: "task: play cello", box: [4, 33, 38, 22] },
        { label: "HUMAN · TEA", detail: "role: conductor", box: [62, 34, 33, 54] },
      ],
      log: ["> location: new york, ny", "> hand signals received ✋", "> following your lead, maestro."],
    },
  },
  "robotic.jpg": {
    title: "Robotic",
    medium: "Photograph",
    year: "October 11, 2026",
    place: "Gentle Monster flagship store, Seoul, Korea",
    note: "Peace sign for the giant robot.",
    frame: "black",
    focus: [50, 75],
    scan: {
      unit: "ROBOT-VISION v2.7",
      detections: [
        { label: "GIANT ROBOT", detail: "size: very · status: friendly", box: [19, 21, 67, 57] },
        { label: "HUMAN · TEA", detail: "mood: adventurous", box: [34, 43, 34, 49] },
        { label: "✌ PEACE SIGN", detail: "threat level: 0", box: [33, 48.5, 7, 5] },
      ],
      log: ["> location: gentle monster flagship, seoul", "> 2 lifeforms found", "> peace detected. hello, human ✌"],
      direct: {
        cmd: "🎬 action! wave hello",
        reply: "beep boop! hello, human ✌",
        from: [37.5, 50.5],
        to: [52, 33],
        cmdAt: [4, 62],
        replyAt: [42, 26],
        part: {
          clip: "33% 22%, 45% 20.5%, 60% 21%, 70% 24%, 72.5% 31%, 71% 39%, 62% 42.5%, 45% 42.5%, 35% 40%, 31.5% 31%",
          origin: [52, 42],
          motion: "nod",
        },
      },
    },
  },
  "sand-robot.jpg": {
    title: "Zen Machine",
    medium: "Photograph",
    year: "August 21, 2026",
    place: "New York, NY",
    note: "Sitting still while a robot arm rakes slow circles into the sand.",
    frame: "white",
    focus: [100, 50],
    scan: {
      unit: "ROBOT-VISION v2.7",
      reveal: "ripple",
      origin: [69, 55],
      detections: [
        { label: "ROBOT ARM", detail: "task: drawing circles", box: [62, 35, 37, 28] },
        { label: "HUMAN · TEA", detail: "status: mesmerized", box: [25, 46, 39, 53] },
      ],
      log: ["> location: new york, ny", "> pattern: ripples · loops: ∞", "> human is watching. keep raking."],
      direct: {
        cmd: "🎬 action! draw a circle",
        reply: "on it, director ◯",
        from: [39.5, 50],
        to: [80, 39],
        cmdAt: [13, 27],
        replyAt: [36, 16],
        part: {
          clip: "69% 50%, 70% 44%, 73% 37%, 78% 34%, 83% 35.5%, 88% 42%, 94% 48%, 99% 52%, 99.5% 64%, 95% 64.5%, 92% 55%, 86% 49%, 80% 45%, 77% 52%",
          origin: [72, 52],
          motion: "sweep",
        },
        sand: [93, 62],
      },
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
