import { useEffect } from "react";
import "../../styles/prints/Prints.sass";
import { PRINTS } from "./Prints.data";

// "Tea's 3D Print Log": things I designed and printed, as a maker's journal
const Prints = () => {
  // Links like /prints#slim-holder: jump to that print once the page has rendered
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="prints">
      <header className="pr-hero">
        <svg className="pr-waves" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern
              id="pr-seigaiha"
              width="40"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <g fill="none" stroke="#fff" strokeWidth="2">
                <circle cx="20" cy="20" r="18" />
                <circle cx="20" cy="20" r="12" />
                <circle cx="20" cy="20" r="6" />
                <circle cx="0" cy="10" r="18" />
                <circle cx="40" cy="10" r="18" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pr-seigaiha)" />
        </svg>
        <div className="pr-seal" aria-hidden="true">
          茶
        </div>
        <div>
          <p className="pr-kicker">Tea's 3D Print Log</p>
          <h1>Six things I designed on my printer this fall</h1>
          <p>
            A camera case, three card holders with my name on them, a lid for
            Costco crème brûlée jars, and a case for an Arduino gauge. Here's
            each one, why I made it, and what I learned.
          </p>
          <p className="pr-by">
            December 2026 · printed on a Bambu Lab A1 mini
          </p>
        </div>
      </header>

      <nav className="pr-toc" aria-label="Prints on this page">
        {PRINTS.map((p) => (
          <a key={p.id} href={`#${p.id}`}>
            {p.short}
          </a>
        ))}
      </nav>

      {PRINTS.map((p, i) => (
        <article
          key={p.id}
          id={p.id}
          className={`pr-post${p.image.width / p.image.height >= 2 ? " pr-wide" : i % 2 ? " pr-flip" : ""}`}
        >
          <figure>
            <img
              src={p.image.src}
              alt={p.image.alt}
              width={p.image.width}
              height={p.image.height}
              loading="lazy"
            />
            <figcaption>{p.image.caption}</figcaption>
          </figure>
          <div className="pr-body">
            <div>
              <p className="pr-num">{String(i + 1).padStart(2, "0")}</p>
              <h2>{p.title}</h2>
              {p.body.map((para, j) => (
                <p key={j}>{para}</p>
              ))}
            </div>
            <div>
              <dl className="pr-specs">
                {p.specs.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              {p.note && <p className="pr-note">{p.note}</p>}
            </div>
          </div>
        </article>
      ))}

      <footer className="pr-credits">
        <h2>Credits</h2>
        <p>
          Three of these build on other people's models, and the credit is
          theirs. The Cascade wallet is based on Hugo's{" "}
          <a
            href="https://www.printables.com/model/246961-cascade-card-wallet-print-in-place"
            target="_blank"
            rel="noreferrer"
          >
            Cascade card wallet (print-in-place)
          </a>
          . The crème brûlée lid is based on GandK_'s Costco crème brûlée cup
          lid, shared under CC BY-NC-SA. The cassette holder's mechanism comes
          from a retro cassette pop-up card holder design. I drew the tea
          artwork and made the fit changes.
        </p>
        <p>Thanks for reading. 茶</p>
      </footer>
    </div>
  );
};

export default Prints;
