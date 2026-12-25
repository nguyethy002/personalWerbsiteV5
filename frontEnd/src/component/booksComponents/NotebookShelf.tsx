import { ReactNode, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/books/NotebookShelf.scss";

// Kuro's notebook, from the pixel game: it falls onto its shelf when the shelf
// scrolls into view, and now and then Kuro looks out from behind it.
const NotebookShelf = ({ children }: { children?: ReactNode }) => {
  const shelf = useRef<HTMLDivElement>(null);
  const [fallen, setFallen] = useState(false);
  useEffect(() => {
    if (!shelf.current) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setFallen(true);
        seen.disconnect();
      },
      { threshold: 0.6 },
    );
    seen.observe(shelf.current);
    return () => seen.disconnect();
  }, []);

  return (
    <div className="bk-shelf ns-shelf" ref={shelf}>
      <Link className={`ns-note${fallen ? " has-fallen" : ""}`} to="/books/notebook" aria-label="Tea's Notebook, a little game. Open it">
        <svg className="ns-kuro" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M8 80Q6 18 40 6q34 12 32 74z" fill="#1b1922" stroke="#4a4458" strokeWidth="2" />
          <path d="M20 80Q18 34 40 24q22 10 20 56z" fill="#cfc8d8" />
          <g className="ns-eyes">
            <circle cx="32" cy="46" r="6" fill="#ffd76a" />
            <circle cx="49" cy="46" r="6" fill="#ffd76a" />
            <circle cx="33" cy="46" r="2.2" fill="#8e1b1f" />
            <circle cx="50" cy="46" r="2.2" fill="#8e1b1f" />
          </g>
          <path d="M31 59q9 6 19 0" stroke="#1b1922" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
        <svg className="ns-book" viewBox="0 0 100 140" aria-hidden="true">
          <path d="M8 4h86a4 4 0 0 1 4 4v124a4 4 0 0 1-4 4H8z" fill="#efe4cc" />
          <path d="M2 2h88a4 4 0 0 1 4 4v128a4 4 0 0 1-4 4H2z" fill="#111014" />
          <path d="M2 2h10v136H2z" fill="#2a2730" />
          <path d="M20 10h66v120H20z" fill="none" stroke="#3a3642" strokeWidth="1.5" />
          <g fill="#f5f0e6" fontFamily='"Times New Roman", "Noto Serif", serif' fontWeight="700" textAnchor="middle">
            <text x="53" y="50" fontSize="19">Tea's</text>
            <text x="53" y="70" fontSize="16">Notebook</text>
          </g>
          <path d="M38 80h30" stroke="#8e1b1f" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M80 2v30l-4-4-4 4V2z" fill="#8e1b1f" />
        </svg>
      </Link>
      <svg className="ns-tea" viewBox="0 0 60 90" aria-hidden="true">
        <path d="M36 4 31 34" stroke="#ef5f7d" strokeWidth="5" strokeLinecap="round" />
        <path d="M10 28h40l-5 58a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4z" fill="#d9a877" />
        <path d="M10 28h40l-1 12H11z" fill="#f3dfc4" />
        <g fill="#3a2213">
          {[[21, 82], [30, 84], [39, 82], [25, 75], [35, 75], [30, 67]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" />
          ))}
        </g>
        <rect x="7" y="22" width="46" height="7" rx="3" fill="#fffaf0" />
      </svg>
      {children}
    </div>
  );
};

export default NotebookShelf;
