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
        <span className="page-kicker">Made by me</span>
        <div className="pr-title">
          <span className="pr-seal" aria-hidden="true">
            茶
          </span>
          <h1>3D Print Log</h1>
        </div>
        <p>
          Six things I designed on my printer this fall: why I made each one,
          and what I learned.
        </p>
        <p className="pr-by">December 2026 · printed on a Bambu Lab A1 mini</p>
      </header>

      <div className="pr-sheet">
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
            {p.video && (
              <figure className="pr-video">
                <video
                  src={p.video.src}
                  poster={p.video.poster}
                  width={p.video.width}
                  height={p.video.height}
                  aria-label={p.video.label}
                  controls
                  playsInline
                  preload="none"
                />
                <figcaption>{p.video.caption}</figcaption>
              </figure>
            )}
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
    </div>
  );
};

export default Prints;
