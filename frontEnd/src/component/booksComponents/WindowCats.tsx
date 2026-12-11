// "Có hai con mèo ngồi bên cửa sổ": two cats at the window. One sits still,
// the other changes places (see Books.scss).
const Cat = ({ which }: { which: "still" | "mover" }) => (
  <svg className={`cat cat-${which}`} viewBox="0 0 60 92" aria-hidden="true">
    <path d="M30 26 C15 29 9 46 10 61 L50 61 C51 46 45 29 30 26 Z" />
    <path d="M15 25 C14 18 14 10 16 4 L25 11 C28 10 32 10 35 11 L44 4 C46 10 46 18 45 25 C43 37 17 37 15 25 Z" />
    <path className="cat-tail" d="M43 57 C57 62 53 75 47 79 C43 82 43 86 46 88" />
  </svg>
);

const WindowCats = () => (
  <>
    <Cat which="still" />
    <Cat which="mover" />
  </>
);

export default WindowCats;
