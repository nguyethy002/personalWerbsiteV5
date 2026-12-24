// My own voice reading each book's page
import haiConMeoAudio from "../../assets/books/hai-con-meo.m4a";
import hoangTuBeAudio from "../../assets/books/hoang-tu-be.m4a";
import lastLectureAudio from "../../assets/books/last-lecture.m4a";
import doraemonAudio from "../../assets/books/doraemon.m4a";
import conanAudio from "../../assets/books/conan.m4a";
import thanDongAudio from "../../assets/books/than-dong.m4a";

// The books on the shelf (/books), in order. To add one, add an entry here:
// three fit on each shelf, and new shelves appear by themselves.
export type Book = {
  id: string;
  title: string;
  author: string;
  lang: string; // of the title
  quoteLang: string;
  // drawn cover: one of the drawings in Covers.tsx, or "plain"
  cover: "cats" | "planet" | "wall" | "door" | "clue" | "village" | "plain";
  color: string;
  quote: string[];
  note: string;
  link?: { to: string; label: string };
  // a recording of me reading this book's page (title, author, note, quote):
  // put the file in src/assets/books/, import it at the top, and set it here
  audio?: string;
};

export const BOOKS: Book[] = [
  {
    id: "hai-con-meo",
    audio: haiConMeoAudio,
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
    audio: hoangTuBeAudio,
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
    audio: lastLectureAudio,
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
  {
    id: "doraemon",
    audio: doraemonAudio,
    title: "Doraemon",
    author: "Fujiko F. Fujio",
    lang: "vi",
    quoteLang: "vi",
    cover: "door",
    color: "#2f9fdf",
    quote: ["Chú mèo máy đến từ tương lai."],
    note: "the robot cat i grew up with. he has his own shelf at my house, so of course he gets a spot on this one.",
    link: { to: "/adventure/tokyo", label: "walk through the pink door" },
  },
  {
    id: "conan",
    audio: conanAudio,
    title: "Thám Tử Lừng Danh Conan",
    author: "Gosho Aoyama",
    lang: "vi",
    quoteLang: "vi",
    cover: "clue",
    color: "#262a4d",
    quote: ["Sự thật chỉ có một!"],
    note: "a teenage detective stuck in a little kid's body, still solving every case before the grown-ups do.",
  },
  {
    id: "than-dong",
    audio: thanDongAudio,
    title: "Thần Đồng Đất Việt",
    author: "Lê Linh",
    lang: "vi",
    quoteLang: "vi",
    cover: "village",
    color: "#b8372b",
    quote: ["Hiền tài là nguyên khí của quốc gia.", "— Thân Nhân Trung"],
    note: "trạng tí, the village kid who outsmarts everybody, and his friends sửu ẹo, dần béo and cả mẹo.",
  },
];
