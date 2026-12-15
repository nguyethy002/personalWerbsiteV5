import { useState } from "react";
import { Link } from "react-router-dom";
import { BOOKS, Book } from "./Books.data";
import CatWindow from "./CatWindow";
import Cover from "./Covers";
import "../../styles/books/Books.scss";

const PER_SHELF = 3;

const Plant = () => (
  <svg className="bk-plant" viewBox="0 0 90 120" aria-hidden="true">
    <path
      d="M45 78C43 52 30 40 14 34M45 78C45 48 48 30 58 12M45 78C48 58 62 48 80 48"
      fill="none"
      stroke="#3f6b3a"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M14 34c-2-12 8-18 20-12 2 10-8 18-20 12ZM58 12c8-10 22-6 24 8-8 8-22 4-24-8ZM80 48c-6 10-20 8-24-2 8-8 20-8 24 2ZM40 58c-12 4-20-4-20-14 12-2 20 4 20 14ZM48 44c-10-2-14-12-8-20 10 2 14 12 8 20Z"
      fill="#5f9654"
    />
    <path d="M24 78H66L61 118H29Z" fill="#c96f45" />
    <path d="M21 74H69V84H21Z" fill="#dc8558" />
  </svg>
);

// The book you picked, lying open
const OpenBook = ({ book }: { book: Book }) => (
  <article className="bk-open" id="bk-open" key={book.id} aria-live="polite">
    <div className="bk-page">
      <h2 lang={book.lang}>{book.title}</h2>
      <p className="bk-author">{book.author}</p>
      <p>{book.note}</p>
      {book.link && <Link to={book.link.to}>{book.link.label}</Link>}
    </div>
    <div className="bk-page">
      <blockquote lang={book.quoteLang}>
        {book.quote.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </blockquote>
    </div>
  </article>
);

const Books = () => {
  const [openId, setOpenId] = useState(BOOKS[0].id);
  const open = BOOKS.find((b) => b.id === openId) ?? BOOKS[0];

  const shelves = Array.from(
    { length: Math.ceil(BOOKS.length / PER_SHELF) },
    (_, i) => BOOKS.slice(i * PER_SHELF, (i + 1) * PER_SHELF),
  );

  return (
    <div className="bk-container">
      <div className="bk-wall" aria-hidden="true" />
      <header className="bk-head">
        <h1>Tea's Bookshelf</h1>
        <p>The books that stayed with me. Tap one to open it.</p>
      </header>

      <div className="bk-case">
        <CatWindow />
        {shelves.map((books, i) => (
          <div className="bk-shelf" key={i}>
            {books.map((book) => (
              <button
                key={book.id}
                type="button"
                className={`bk-book${book.id === open.id ? " is-open" : ""}`}
                aria-pressed={book.id === open.id}
                aria-controls="bk-open"
                aria-label={`${book.title}, ${book.author}`}
                onClick={() => setOpenId(book.id)}
              >
                <Cover book={book} />
              </button>
            ))}
            {books.length < PER_SHELF && <Plant />}
          </div>
        ))}
        <div className="bk-shelf bk-desk">
          <OpenBook key={open.id} book={open} />
        </div>
      </div>
      <p className="bk-secret">
        <Link to="/books/notebook">📓 A black notebook fell onto the shelf... open it?</Link>
      </p>
    </div>
  );
};

export default Books;
