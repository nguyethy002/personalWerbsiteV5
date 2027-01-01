import { useCallback, useEffect, useRef, useState } from "react";

// Plays one recording at a time (my own voice reading a book's page),
// and reports how far along it is, for the spinning reels and progress bar.
export type TapeState = "idle" | "playing" | "paused" | "done";

export function useTape() {
  const el = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<TapeState>("idle");
  const [progress, setProgress] = useState(0);
  const [rate, setRateState] = useState(1);
  // A loudness meter on the recording, so the reader's mouth moves with my voice.
  const meter = useRef<{ node: AnalyserNode; buf: Uint8Array } | null>(null);
  const ctx = useRef<AudioContext | null>(null);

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

  useEffect(() => () => {
    el.current?.pause();
    el.current = null;
    ctx.current?.close().catch(() => {});
  }, []);

  // Only route the audio through Web Audio once the context is actually running,
  // so a blocked context can never silence the recording.
  const connect = (a: HTMLAudioElement) => {
    if (ctx.current) { ctx.current.resume().catch(() => {}); return; }
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!C) return;
    try {
      const c = new C();
      ctx.current = c;
      c.resume().then(() => {
        if (c.state !== "running" || meter.current) return;
        const node = c.createAnalyser();
        node.fftSize = 512;
        c.createMediaElementSource(a).connect(node);
        node.connect(c.destination);
        meter.current = { node, buf: new Uint8Array(node.fftSize) };
      }).catch(() => {});
    } catch { /* no meter, the reader just flaps */ }
  };

  // 0..1, how loud I am right now (null when there's no meter).
  const level = useCallback(() => {
    const m = meter.current;
    if (!m) return null;
    m.node.getByteTimeDomainData(m.buf);
    let sum = 0;
    for (let i = 0; i < m.buf.length; i++) { const v = (m.buf[i] - 128) / 128; sum += v * v; }
    return Math.min(1, Math.sqrt(sum / m.buf.length) * 4);
  }, []);

  const play = useCallback((src: string) => {
    const a = audio();
    if (!a.src.endsWith(src)) a.src = src;
    a.currentTime = 0;
    a.playbackRate = rate;
    setProgress(0);
    connect(a);
    a.play().catch(() => setState("idle"));
  }, [rate]);

  const toggle = useCallback(() => {
    const a = el.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => setState("idle"));
    else a.pause();
  }, []);

  // jump to a spot, 0 at the start and 1 at the end
  const seek = useCallback((to: number) => {
    const a = el.current;
    if (!a?.duration) return;
    a.currentTime = to * a.duration;
    setProgress(to);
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

  return { state, progress, rate, setRate, play, toggle, seek, stop, level };
}
