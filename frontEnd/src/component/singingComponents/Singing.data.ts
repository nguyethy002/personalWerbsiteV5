// Voice memos of me singing (/books/singing), newest first.
// To add one: put the file in src/assets/singing/ with a plain name (phones name
// memos after where you are, so never keep that name), import it, add an entry.
import memo2 from "../../assets/singing/memo-2.m4a";
import memo1 from "../../assets/singing/memo-1.m4a";

export type Take = {
  id: string;
  title: string;
  src: string;
  seconds: number;
};

export const TAKES: Take[] = [
  {
    id: "memo-2",
    title: "Voice memo no. 2",
    src: memo2,
    seconds: 21,
  },
  {
    id: "memo-1",
    title: "Voice memo no. 1",
    src: memo1,
    seconds: 45,
  },
];
