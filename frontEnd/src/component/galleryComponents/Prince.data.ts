// Little Prince page (/adventure/prince): every photo is a small round planet.
// Captions are placeholders: rewrite them in your own words.
import sofa from "../../assets/prince/sofa.jpg";
import moon from "../../assets/prince/moon.jpg";
import house from "../../assets/prince/house.jpg";
import fox from "../../assets/prince/fox.jpg";
import village from "../../assets/prince/village.jpg";
import crossing from "../../assets/prince/crossing.jpg";
import steps from "../../assets/prince/steps.jpg";
import hat from "../../assets/prince/hat.jpg";

export const PRINCE = {
  kicker: "Now exploring",
  title: "My Little Planet",
  subtitle:
    "Somehow I found the Little Prince in both Macau and Busan, on the same trip. October 2026.",
  quote: [
    "To become spring means accepting the risk of winter.",
    "To become presence means accepting the risk of absence.",
  ],
  quoteBy: "Antoine de Saint-Exupéry",
};

// What he teaches, each shown after the planet it belongs to
export const LESSONS: Record<
  string,
  { sketch: "rose" | "star"; title: string; text: string }
> = {
  "The Fox": {
    sketch: "rose",
    title: "Trân trọng sự kết nối.",
    text: "Thời gian và sự chăm sóc bạn dành cho ai đó (như cách hoàng tử bé chăm sóc hoa hồng) chính là điều khiến họ trở nên độc nhất vô nhị.",
  },
  "The Hat": {
    sketch: "star",
    title: "Giữ gìn tâm hồn trẻ thơ.",
    text: "Tác phẩm nhắc nhở người lớn đừng đánh mất trí tưởng tượng, sự tò mò và khả năng cảm nhận những giá trị tinh thần thuần khiết giữa cuộc sống đầy tính toán.",
  },
};

export type Planet = { name: string; line: string; src: string; alt: string };

export const PLANETS: Planet[] = [
  {
    name: "The Sofa",
    line: "i asked if this seat was taken. he scooted over.",
    src: sofa,
    alt: "Thy sitting on a green sofa beside a giant Little Prince and his fox, in front of a wall of roses",
  },
  {
    name: "The Moon",
    line: "a busy mall in macau, and he still found the quietest seat.",
    src: moon,
    alt: "A Little Prince statue sitting on a crescent moon",
  },
  {
    name: "The Hat",
    line: "the bag i bought in macau. and no, it's not a hat.",
    src: hat,
    alt: "A blue Little Prince tote bag, with the snake that swallowed an elephant on it, bought in Macau",
  },
  {
    name: "The Village",
    line: "so i went to busan, where even the hills are full of tiny houses.",
    src: village,
    alt: "Thy in a white cap and sunglasses, in front of a hillside of colorful houses in Busan",
  },
  {
    name: "The House",
    line: "turns out one of them is his.",
    src: house,
    alt: "Thy pointing up at the bright blue Little Prince House in Busan",
  },
  {
    name: "The Fox",
    line: "you become responsible, forever, for what you have tamed.",
    src: fox,
    alt: "A wall mural of the Little Prince holding his fox under the stars",
  },
  {
    name: "The Steps",
    line: "nowhere to move my chair, so i just waited for the sunset.",
    src: steps,
    alt: "Thy daydreaming on stairs covered in tiny colorful tile houses in Busan",
  },
  {
    name: "The Crossing",
    line: "one last look before the next planet.",
    src: crossing,
    alt: "Thy standing in a sunny street in Busan, with the sea behind",
  },
];

// What the sunset button says, by how many sunsets you've watched
export const sunsetLine = (n: number) => {
  if (n === 0)
    return "his planet is so small, you only have to move your chair.";
  if (n === 1) return "one sunset. again?";
  if (n < 10) return `${n} sunsets.`;
  if (n < 43) return `${n} sunsets. do you want to talk about it?`;
  if (n === 43) return "43 sunsets. one more.";
  if (n === 44) return "44 sunsets. you must have been very sad today.";
  return `${n} sunsets. even he stopped at 44.`;
};
