import { useEffect, useState } from "react";

// One typist for the whole intro: lines are typed one after another, like a
// person at a keyboard, instead of all lines animating at once.

export type TypeLine = {
  text: string;
  speed: number; // ms per character
  pauseAfter: number; // ms to wait before the next line starts
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Returns how many characters of each line are visible right now.
export const useTypewriter = (lines: TypeLine[], startDelay = 300) => {
  const total = lines.map((l) => l.text.length);
  const [shown, setShown] = useState<number[]>(() =>
    prefersReducedMotion() ? total : lines.map(() => 0)
  );

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let line = 0;
    let char = 0;
    let timer: number;
    const tick = () => {
      if (line >= lines.length) return;
      char += 1;
      const l = line, c = char;
      setShown((prev) => prev.map((n, i) => (i === l ? c : n)));
      if (char >= lines[line].text.length) {
        const pause = lines[line].pauseAfter;
        line += 1;
        char = 0;
        timer = window.setTimeout(tick, pause);
      } else {
        timer = window.setTimeout(tick, lines[line].speed);
      }
    };
    timer = window.setTimeout(tick, startDelay);
    return () => window.clearTimeout(timer);
    // The intro text is fixed, so this only runs once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The caret sits on the line being typed, or stays at the end when done.
  let active = shown.findIndex((n, i) => n < total[i]);
  if (active === -1) active = lines.length - 1;
  return { shown, active };
};

// Renders a line with the not-yet-typed part kept in place but invisible,
// so the layout is final from the first frame and nothing jumps.
export const TypedText = ({
  text,
  count,
  caret,
}: {
  text: string;
  count: number;
  caret: boolean;
}) => (
  <>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">
      {text.slice(0, count)}
      {caret && <span className="type-caret" />}
      <span className="type-rest">{text.slice(count)}</span>
    </span>
  </>
);
