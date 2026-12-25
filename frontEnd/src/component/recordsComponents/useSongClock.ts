import { RefObject, useCallback, useEffect, useRef } from "react";

const PLAYER = "https://www.youtube-nocookie.com";
const PLAYING = 1;

// Where the song is right now, as told by the YouTube player. The player only
// reports now and then, so the time in between is counted here.
export const useSongClock = (player: RefObject<HTMLIFrameElement>) => {
  const song = useRef({ time: 0, duration: 0, playing: false, at: 0 });

  useEffect(() => {
    let heard = false;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== PLAYER || e.source !== player.current?.contentWindow) return;
      let info;
      try {
        info = JSON.parse(e.data).info;
      } catch {
        return;
      }
      heard = true;
      if (!info || typeof info !== "object") return;
      const s = song.current;
      const now = performance.now();
      if (s.playing) s.time += (now - s.at) / 1000;
      s.at = now;
      if (typeof info.currentTime === "number") s.time = info.currentTime;
      if (info.duration > 0) s.duration = info.duration;
      if (typeof info.playerState === "number") s.playing = info.playerState === PLAYING;
    };
    window.addEventListener("message", onMessage);
    // ask the player to start reporting, until it answers
    const hello = window.setInterval(() => {
      if (heard) return window.clearInterval(hello);
      player.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), PLAYER);
    }, 300);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearInterval(hello);
    };
  }, [player]);

  return useCallback(() => {
    const s = song.current;
    const duration = s.duration || 200;
    const time = s.time + (s.playing ? (performance.now() - s.at) / 1000 : 0);
    return { time: Math.min(time, duration), duration };
  }, []);
};
