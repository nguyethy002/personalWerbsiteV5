// Van Gogh adventure page (/adventure/vangogh): the Beyond Van Gogh
// exhibition, December 2021. Each scene is hung like a painting, with a wall
// label beside it. Captions are placeholders: rewrite them in your own words.
import starry from "../../assets/vangogh/starry.jpg";
import drive from "../../assets/vangogh/drive.jpg";
import entrance from "../../assets/vangogh/entrance.jpg";
import flowers from "../../assets/vangogh/flowers.jpg";
import blossom from "../../assets/vangogh/blossom.jpg";
import portrait from "../../assets/vangogh/portrait.jpg";
import facing from "../../assets/vangogh/facing.jpg";
import rhone from "../../assets/vangogh/rhone.mp4";
import rhonePoster from "../../assets/vangogh/rhone-poster.jpg";
import painting from "../../assets/vangogh/painting.mp4";
import paintingPoster from "../../assets/vangogh/painting-poster.jpg";

export type Piece = {
  src: string;
  w: number; // real size, so photos keep their own shape and don't jump
  h: number;
  alt: string;
  poster?: string; // set for videos
};

export type VanGoghScene = {
  title: string;
  line: string;
  pieces: Piece[];
};

export const VANGOGH = {
  kicker: "Now exploring",
  title: "Inside the Painting",
  subtitle:
    "Beyond Van Gogh, December 2021. A dark room, and paintings taller than me.",
  end: "lights on. the stars stayed with me, though.",
};

export const SCENES: VanGoghScene[] = [
  {
    title: "The Visitor",
    line: "yellow mask, to match the stars.",
    pieces: [
      {
        src: starry,
        w: 1200,
        h: 1600,
        alt: "Thy in a yellow mask and long coat, standing inside a wall-sized Starry Night",
      },
    ],
  },
  {
    title: "On the Way In",
    line: "from the back seat to the first wall.",
    pieces: [
      { src: drive, w: 921, h: 1400, alt: "A selfie of Thy in the car" },
      {
        src: entrance,
        w: 861,
        h: 1400,
        alt: "The Beyond Van Gogh entrance wall, with a quote about love from a letter to Theo",
      },
    ],
  },
  {
    title: "Flowers, Awake",
    line: "flowers that never have to wilt.",
    pieces: [
      {
        src: flowers,
        w: 1600,
        h: 1152,
        alt: "Van Gogh's flower paintings projected tall on a dark wall",
      },
    ],
  },
  {
    title: "Night on the River",
    line: "the water moved. i forgot it was paint.",
    pieces: [
      {
        src: rhone,
        poster: rhonePoster,
        w: 1360,
        h: 1000,
        alt: "Starry Night Over the Rhône, projected and gently moving",
      },
    ],
  },
  {
    title: "Almond Blossom",
    line: "spring, in the middle of december.",
    pieces: [
      {
        src: blossom,
        w: 1600,
        h: 1136,
        alt: "Almond Blossom filling a whole wall in blue and white",
      },
    ],
  },
  {
    title: "Face to Face",
    line: "he's bigger than i expected.",
    pieces: [
      {
        src: portrait,
        w: 1003,
        h: 1400,
        alt: "Van Gogh's self-portrait with a palette, projected on a wall",
      },
      {
        src: facing,
        w: 933,
        h: 1400,
        alt: "Thy in profile, small in front of a giant Van Gogh portrait",
      },
    ],
  },
  {
    title: "The Sky, Unfinished",
    line: "then the wall started painting itself.",
    pieces: [
      {
        src: painting,
        poster: paintingPoster,
        w: 1800,
        h: 660,
        alt: "The Starry Night's swirl painting itself across a wall",
      },
    ],
  },
];
