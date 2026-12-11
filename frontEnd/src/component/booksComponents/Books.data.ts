// The books on the shelf (/books), in order. To add one, add an entry here:
// three fit on each shelf, and new shelves appear by themselves.
export type Book = {
  id: string;
  title: string;
  author: string;
  lang: string; // of the title
  quoteLang: string;
  // drawn cover: one of the drawings in Covers.tsx, or "plain"
  cover: "cats" | "planet" | "wall" | "plain";
  color: string;
  quote: string[];
  note: string;
  link?: { to: string; label: string };
};

export const BOOKS: Book[] = [
  {
    id: "hai-con-meo",
    title: "Có hai con mèo ngồi bên cửa sổ",
    author: "Nguyễn Nhật Ánh",
    lang: "vi",
    quoteLang: "vi",
    cover: "cats",
    color: "#1f4e5f",
    quote: [
      "Có hai con mèo ngồi bên cửa sổ,",
      "một con ngồi yên, một con đổi chỗ.",
    ],
    note: "a cat who would rather be friends with a mouse. these two liked it here so much, they took the window.",
  },
  {
    id: "hoang-tu-be",
    title: "Hoàng Tử Bé",
    author: "Antoine de Saint-Exupéry",
    lang: "vi",
    quoteLang: "en",
    cover: "planet",
    color: "#f6ead0",
    quote: ["you become responsible, forever, for what you have tamed."],
    note: "the one i keep running into: in macau, in busan, and now on my own shelf.",
    link: { to: "/adventure/prince", label: "see where i found him" },
  },
  {
    id: "last-lecture",
    title: "The Last Lecture",
    author: "Randy Pausch, with Jeffrey Zaslow",
    lang: "en",
    quoteLang: "en",
    cover: "wall",
    color: "#16283f",
    quote: [
      "We cannot change the cards we are dealt, just how we play the hand.",
    ],
    note: "a professor's last talk, about childhood dreams and the brick walls in front of them.",
  },
];
