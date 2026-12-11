import type { Book } from "./Books.data";

// Covers drawn for this shelf (not the books' real cover art). 120×170.
const Cats = () => (
  <>
    <rect x="22" y="76" width="76" height="62" rx="3" fill="#f5c469" />
    <path d="M60 76v62M22 104h76" stroke="#1f4e5f" strokeWidth="4" />
    <circle cx="82" cy="90" r="7" fill="#fff6df" />
    <rect x="16" y="136" width="88" height="6" rx="2" fill="#f7efe0" />
    <g fill="#1b1410">
      <path d="M44 112c-7 2-9 14-9 25h18c0-11-2-23-9-25Z" />
      <path d="M37 111c-1-4-1-8 0-11l5 4h4l5-4c1 3 1 7 0 11-1 6-13 6-14 0Z" />
    </g>
    <g fill="#c2410c">
      <path d="M76 114c-7 2-9 13-9 23h18c0-10-2-21-9-23Z" />
      <path d="M69 113c-1-4-1-8 0-11l5 4h4l5-4c1 3 1 7 0 11-1 6-13 6-14 0Z" />
    </g>
  </>
);

const Planet = () => (
  <>
    <circle cx="60" cy="150" r="46" fill="#e8c98f" />
    <circle cx="42" cy="136" r="6" fill="#d9b374" />
    <circle cx="78" cy="148" r="8" fill="#d9b374" />
    <path d="M60 105V84" stroke="#5f8a4c" strokeWidth="3" />
    <path d="M60 97q9-1 10-8-9 0-10 8Z" fill="#5f8a4c" />
    <circle cx="60" cy="80" r="7" fill="#c8324f" />
    <path
      d="m96 84 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1ZM22 92l1.5 4 4 .5-3 2.5 1 4-3.5-2.5-3.5 2.5 1-4-3-2.5 4-.5Z"
      fill="#e0a92e"
    />
  </>
);

// a brick wall, and a ladder up to the stars behind it
const Wall = () => (
  <>
    <path
      d="m88 62 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1ZM38 72l1.5 4 4 .5-3 2.5 1 4-3.5-2.5-3.5 2.5 1-4-3-2.5 4-.5ZM66 80l1.2 3 3 .5-2.3 2 .8 3.2-2.7-1.8-2.7 1.8.8-3.2-2.3-2 3-.5Z"
      fill="#f4c95d"
    />
    <path d="M0 104h120v66H0Z" fill="#a9492f" />
    <path
      d="M0 104h120M0 117h120M0 130h120M0 143h120M0 156h120M20 104v13M60 104v13M100 104v13M0 117v13M40 117v13M80 117v13M20 130v13M60 130v13M100 130v13M40 143v13M80 143v13M20 156v14M60 156v14M100 156v14"
      stroke="#d98a68"
      strokeWidth="2"
    />
    <path
      d="M76 170 80 88M96 170 92 88M79 100h14M78 114h16M78 128h17M77 142h18M76 156h19"
      fill="none"
      stroke="#f3dfb4"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </>
);

const Cover = ({ book }: { book: Book }) => (
  <span
    className={`bk-cover bk-cover-${book.cover}`}
    style={{ backgroundColor: book.color }}
  >
    <svg viewBox="0 0 120 170" aria-hidden="true">
      {book.cover === "cats" && <Cats />}
      {book.cover === "planet" && <Planet />}
      {book.cover === "wall" && <Wall />}
    </svg>
    <span className="bk-cover-title" lang={book.lang}>
      {book.title}
    </span>
  </span>
);

export default Cover;
