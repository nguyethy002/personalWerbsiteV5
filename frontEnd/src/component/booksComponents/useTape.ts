import { useCallback, useEffect, useRef, useState } from "react";

// Plays one recording at a time (my own voice reading a book's page),
// and reports how far along it is, for the spinning reels and progress bar.
export type TapeState = "idle" | "playing" | "paused" | "done";

export function useTape() {
  const el = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<TapeState>("idle");
  const [progress, setProgress] = useState(0);
  const [rate, setRateState] = useState(1);

  const audio = () => {
    if (!el.current) {
      const a = new Audio();
      a.preload = "metadata";
      a.addEventListener("timeupdate", () => a.duration && setProgress(a.currentTime / a.duration));
      a.addEventListener("play", () => setState("playing"));
      a.addEventListener("pause", () => !a.ended && a.currentTime > 0 && setState("paused"));
      a.addEventListener("ended", () => { setProgress(1); setState("done"); });
      el.current = a;
    }
    return el.current;
  };

  useEffect(() => () => { el.current?.pause(); el.current = null; }, []);

  const play = useCallback((src: string) => {
    const a = audio();
    if (!a.src.endsWith(src)) a.src = src;
    a.currentTime = 0;
    a.playbackRate = rate;
    setProgress(0);
    a.play().catch(() => setState("idle"));
  }, [rate]);

  const toggle = useCallback(() => {
    const a = el.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => setState("idle"));
    else a.pause();
  }, []);

  const stop = useCallback(() => {
    const a = el.current;
    if (a) { a.pause(); a.currentTime = 0; }
    setProgress(0);
    setState("idle");
  }, []);

  const setRate = useCallback((r: number) => {
    setRateState(r);
    if (el.current) el.current.playbackRate = r;
  }, []);

  return { state, progress, rate, setRate, play, toggle, stop };
}
