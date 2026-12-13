import { useCallback, useEffect, useRef, useState } from "react";

// The royal album on the Joseon page: my hanbok portraits from Gyeongbokgung,
// hung like Joseon scrolls (족자). Click one to see it large.
const files = import.meta.glob<string>("../../assets/korea/album/*.webp", {
  eager: true,
  import: "default",
});
const src = (n: number) => files[`../../assets/korea/album/${n}.webp`];

type Leaf = { n: number; ko: string; en: string; wide?: boolean };

// my favourite first, hung large; then the rest in the order I walked
const leaves: Leaf[] = [
  { n: 1327, ko: "초록 대문", en: "The green doors" },
  { n: 1184, ko: "궁궐 문 앞", en: "At the palace gate" },
  { n: 1150, ko: "근정전 회랑", en: "The throne hall cloister" },
  { n: 1191, ko: "근정전", en: "Geunjeongjeon, the throne hall" },
  { n: 1205, ko: "근정전", en: "Before the throne" },
  { n: 1216, ko: "근정전 앞마당", en: "The throne hall courtyard" },
  { n: 1241, ko: "작은 문", en: "A little gate" },
  { n: 1268, ko: "목조 전각", en: "The wooden hall" },
  { n: 1270, ko: "목조 전각", en: "Under the eaves" },
  { n: 1290, ko: "목조 전각", en: "Resting by the lattice doors" },
  { n: 1291, ko: "목조 전각", en: "On the hall steps" },
  { n: 1299, ko: "구현문", en: "Guhyeonmun gate" },
  { n: 1341, ko: "초록 대문", en: "Waiting at the green doors" },
  { n: 1345, ko: "붉은 문", en: "The red door" },
  { n: 1348, ko: "청연루", en: "Cheongyeollu" },
  { n: 1352, ko: "열린 문", en: "The open doors" },
  { n: 1362, ko: "가을 나무", en: "The autumn tree" },
  { n: 1372, ko: "향원정", en: "Hyangwonjeong pavilion", wide: true },
  { n: 1373, ko: "향원정 연못", en: "By the Hyangwonjeong pond" },
  { n: 1404, ko: "긴 회랑", en: "The long corridor" },
  { n: 1411, ko: "만시문", en: "Mansimun gate" },
  { n: 1435, ko: "경회루", en: "Gyeonghoeru pavilion", wide: true },
];

const KoreaAlbum = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const step = useCallback(
    (d: number) =>
      setOpen((i) => (i === null ? i : (i + d + leaves.length) % leaves.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const leaf = open === null ? null : leaves[open];

  const scroll = (i: number, lazy: boolean) => {
    const l = leaves[i];
    return (
      <button
        type="button"
        className="jo-scroll"
        onClick={() => show(i)}
        aria-label={`${l.en}: open larger`}
      >
        <span className="jo-rod" aria-hidden="true" />
        <span className="jo-mount">
          <img
            src={src(l.n)}
            alt={`Mika in a hanbok: ${l.en.toLowerCase()}`}
            width={l.wide ? 1100 : 733}
            height={l.wide ? 733 : 1100}
            loading={lazy ? "lazy" : undefined}
            decoding="async"
          />
          <span className="jo-label">
            <span lang="ko">{l.ko}</span>
            <span>{l.en}</span>
          </span>
        </span>
        <span className="jo-rod jo-rod-bottom" aria-hidden="true" />
      </button>
    );
  };

  return (
    <section className="jo-album" aria-labelledby="jo-album-title">
      <header>
        <span className="jo-kicker">
          <span lang="ko">왕실 화첩</span> · The royal album
        </span>
        <h2 id="jo-album-title">Portraits of the Combat Princess</h2>
        <p>Hanbok on top, Dr. Martens underneath. Gyeongbokgung, October 2026.</p>
      </header>

      <div className="jo-featured">{scroll(0, false)}</div>

      <ul className="jo-scrolls">
        {leaves.slice(1).map((l, i) => (
          <li key={l.n} className={l.wide ? "is-wide" : undefined}>
            {scroll(i + 1, true)}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="jo-lightbox"
        aria-label="Portrait"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        {leaf && (
          <figure>
            <img src={src(leaf.n)} alt={`Mika in a hanbok: ${leaf.en.toLowerCase()}`} />
            <figcaption>
              <span lang="ko">{leaf.ko}</span> · {leaf.en}
              <span className="jo-count">
                {open! + 1} / {leaves.length}
              </span>
            </figcaption>
          </figure>
        )}
        <button
          type="button"
          className="jo-lb-btn jo-lb-prev"
          onClick={() => step(-1)}
          aria-label="Previous portrait"
        >
          ‹
        </button>
        <button
          type="button"
          className="jo-lb-btn jo-lb-next"
          onClick={() => step(1)}
          aria-label="Next portrait"
        >
          ›
        </button>
        <button
          type="button"
          className="jo-lb-btn jo-lb-close"
          onClick={() => dialog.current?.close()}
          aria-label="Close"
        >
          ×
        </button>
      </dialog>
    </section>
  );
};

export default KoreaAlbum;
