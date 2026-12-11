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

// the door that goes anywhere, left open among the clouds
const Door = () => (
  <>
    <g fill="#e8f6ff">
      <path d="M-6 128q4-14 18-10 8-12 22-2 14-2 12 12ZM78 70q3-9 13-6 7-8 16 0 10-1 9 8H78Z" />
      <path d="M0 152h120v18H0Z" />
    </g>
    <path d="M46 66h42v88H46Z" fill="#c73f78" />
    <path d="M52 72h30v82H52Z" fill="#fff6cf" />
    <path d="m67 96 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="#f4c430" />
    <path
      d="M52 72 30 82v82l22-10Z"
      fill="#f27ba6"
      stroke="#c73f78"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <circle cx="36" cy="121" r="3" fill="#f4c430" />
  </>
);

// a magnifying glass over footprints, and a red bow tie
const Clue = () => (
  <>
    <g fill="#474d80">
      <path d="M0 170V118h20v-16h22v24h18v-34h24v22h18v-12h18v68Z" />
    </g>
    <g fill="#f4c95d">
      <path d="M26 110h5v6h-5ZM66 100h5v6h-5ZM74 112h5v6h-5ZM106 112h5v6h-5ZM8 128h5v6H8Z" />
    </g>
    <path
      d="m78 128 26 28"
      stroke="#c98a4b"
      strokeWidth="11"
      strokeLinecap="round"
    />
    <circle
      cx="58"
      cy="107"
      r="28"
      fill="#dff1f7"
      stroke="#f3dfb4"
      strokeWidth="6"
    />
    <g fill="#262a4d">
      <ellipse cx="50" cy="109" rx="5" ry="8" transform="rotate(-12 50 109)" />
      <ellipse cx="66" cy="99" rx="5" ry="8" transform="rotate(12 66 99)" />
      <circle cx="51.5" cy="122" r="3.5" />
      <circle cx="64" cy="112" r="3.5" />
    </g>
    <path
      d="M60 72 40 62v20ZM60 72l20-10v20Z"
      fill="#d5333f"
      stroke="#d5333f"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <circle cx="60" cy="72" r="5" fill="#a81f2b" />
  </>
);

// a kite over the rice fields, between two stands of bamboo
const Village = () => (
  <>
    <circle cx="60" cy="122" r="26" fill="#f4c95d" />
    <path d="M0 136q30-12 60 0t60-4v38H0Z" fill="#7fa650" />
    <path d="M0 150q34-10 64 2t56-4v22H0Z" fill="#5c8a3f" />
    <path
      d="M6 160q20-6 40 0M66 164q20-6 44-2"
      fill="none"
      stroke="#a9c877"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <g fill="none" stroke="#2f5a34" strokeWidth="6" strokeLinecap="round">
      <path d="M14 168q2-44-4-84M106 168q-2-40 5-74" />
    </g>
    <g fill="#3f7a3d">
      <path d="M10 92q14-12 22-8-6 10-22 8ZM11 108q-12-8-16-4 4 9 16 4ZM13 122q14-10 22-6-7 9-22 6ZM110 104q-14-12-22-8 6 10 22 8ZM107 124q-14-9-22-5 8 9 22 5Z" />
    </g>
    <path d="M60 94q4 20-6 48" fill="none" stroke="#f7efe0" strokeWidth="1.5" />
    <path d="M34 78q26-20 52 0-13-5-26 4-13-9-26-4Z" fill="#f7efe0" />
    <path d="m60 70 7 12-7 14-7-14Z" fill="#2f6f8f" />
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
      {book.cover === "door" && <Door />}
      {book.cover === "clue" && <Clue />}
      {book.cover === "village" && <Village />}
    </svg>
    <span className="bk-cover-title" lang={book.lang}>
      {book.title}
    </span>
  </span>
);

export default Cover;
