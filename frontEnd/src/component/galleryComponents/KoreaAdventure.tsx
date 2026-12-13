import { useCallback, useEffect, useRef, useState } from "react";
import AdventureSwitch from "./AdventureSwitch";
import NextAdventure from "./NextAdventure";
import Irworobongdo from "./Irworobongdo";
import KoreaAlbum from "./KoreaAlbum";
import film from "../../assets/korea/mika-in-korea.mp4";
import poster from "../../assets/korea/poster.jpg";
import "../../styles/gallery/Korea.scss";

// Joseon adventure (/adventure/korea): my hanbok day at Gyeongbokgung as a
// little K-drama, shown in front of the king's Sun, Moon and Five Peaks screen.
// The film is cut to the beat of "Yearning Heart" (A'ST1, Boys Over Flowers),
// which plays beside it from YouTube's official upload. The song is the clock:
// the film starts when the song does and is nudged back whenever they drift.
// The film's own track is silent; its volume control turns the song up and down.
const SONG = "https://www.youtube-nocookie.com/embed/iWnUp1POUTY";
const FADE = 6; // seconds: the song fades out over the end card

const KoreaAdventure = () => {
  const ref = useRef<HTMLVideoElement>(null);
  const song = useRef<HTMLIFrameElement>(null);
  const [started, setStarted] = useState(false);
  const [ost, setOst] = useState(false);
  const synced = useRef(false); // film follows the song
  const waiting = useRef(false); // film is waiting for the song to start
  const nudging = useRef(false); // our own seek, not the viewer's
  const holdUntil = useRef(0); // after a viewer's seek, let the song catch up
  const fallback = useRef<number>();

  const tell = useCallback(
    (func: string, args: unknown[] = []) =>
      song.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args }),
        "*",
      ),
    [],
  );

  // no song (blocked, offline, stuck buffering): the film plays on, silent
  const giveUpAfter = useCallback(
    (ms: number) => {
      window.clearTimeout(fallback.current);
      fallback.current = window.setTimeout(() => {
        const v = ref.current;
        if (!v || !waiting.current) return;
        waiting.current = false;
        synced.current = false;
        tell("pauseVideo");
        v.play().catch(() => {});
      }, ms);
    },
    [tell],
  );

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== song.current?.contentWindow) return;
      let info: { playerState?: number; currentTime?: number } | undefined;
      try {
        info = JSON.parse(e.data).info;
      } catch {
        return;
      }
      const v = ref.current;
      if (!info || !v || !synced.current) return;
      const t = info.currentTime;
      if (info.playerState === 3 && !v.paused && !waiting.current) {
        // the song is buffering: hold the film until it plays again
        waiting.current = true;
        v.pause();
        giveUpAfter(8000);
      } else if (info.playerState === 1 && waiting.current) {
        // the song is really playing now: start the film with it
        waiting.current = false;
        window.clearTimeout(fallback.current);
        if (t !== undefined) {
          nudging.current = true;
          v.currentTime = t;
        }
        v.play().catch(() => {});
      } else if (
        t !== undefined &&
        !v.paused &&
        !waiting.current &&
        performance.now() > holdUntil.current
      ) {
        if (Math.abs(v.currentTime - t) > 0.25) {
          nudging.current = true;
          v.currentTime = t;
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(fallback.current);
    };
  }, [giveUpAfter]);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    synced.current = true;
    waiting.current = true;
    if (ost) {
      tell("setVolume", [songVolume()]);
      tell("seekTo", [0, true]);
      tell("playVideo");
    }
    setOst(true);
    giveUpAfter(5000);
  };

  const onFilmPlay = () => {
    if (!synced.current || waiting.current) return;
    holdUntil.current = performance.now() + 1500;
    tell("seekTo", [ref.current?.currentTime ?? 0, true]);
    tell("playVideo");
  };
  const onFilmPause = () => {
    if (synced.current && !waiting.current) tell("pauseVideo");
  };
  const onFilmSeeked = () => {
    if (nudging.current) {
      nudging.current = false;
      return;
    }
    if (synced.current) {
      holdUntil.current = performance.now() + 1500;
      tell("seekTo", [ref.current?.currentTime ?? 0, true]);
    }
  };
  // the film's volume slider and mute button control the song
  const songVolume = () => {
    const v = ref.current;
    if (!v || v.muted) return 0;
    const left = v.duration ? v.duration - v.currentTime : FADE;
    return Math.round(100 * v.volume * Math.min(1, Math.max(0, left / FADE)));
  };
  const onFilmVolume = () => {
    if (synced.current) tell("setVolume", [songVolume()]);
  };

  return (
    <div className="jo-container">
      <Irworobongdo />
      <header className="jo-entrance">
        <span className="jo-kicker">
          <span lang="ko">어전 상영</span> · A royal screening
        </span>
        <h1>
          Mika of{" "}
          <span className="jo-last">
            Joseon
            <span className="jo-seal" lang="ko" aria-hidden="true">
              <span>미</span>
              <span>카</span>
            </span>
          </span>
        </h1>
        <p>
          One autumn day in a hanbok at Gyeongbokgung, the palace where
          Joseon&rsquo;s kings and queens once lived. (Royal privilege:
          princesses in hanbok get in for free.) October 2026.
        </p>
        <AdventureSwitch />
      </header>

      <figure className="jo-film">
        <div className={`jo-frame${started ? " is-open" : ""}`}>
          <div className="jo-stage">
            <video
              ref={ref}
              src={film}
              poster={poster}
              controls={started}
              playsInline
              preload="none"
              width={1920}
              height={1080}
              onPlay={onFilmPlay}
              onPause={onFilmPause}
              onSeeked={onFilmSeeked}
              onTimeUpdate={onFilmVolume}
              onVolumeChange={onFilmVolume}
              aria-label="Mika of Joseon, a short film of my day at Gyeongbokgung"
            />
            {/* red silk curtains: they sweep open when the film starts */}
            <div className="jo-curtain jo-curtain-left" aria-hidden="true" />
            <div className="jo-curtain jo-curtain-right" aria-hidden="true" />
            {!started && (
              <button type="button" className="jo-play" onClick={play}>
                <span aria-hidden="true">▶</span> Play the film
              </button>
            )}
          </div>
        </div>
        <figcaption>
          <span>2 min · sound on</span>
          <span lang="ko">景福宮 · 경복궁</span>
        </figcaption>
      </figure>

      {/* the official YouTube upload of the OST, loaded only when asked */}
      <aside className="jo-ost" aria-label="Boys Over Flowers soundtrack">
        {ost ? (
          <iframe
            ref={song}
            src={`${SONG}?autoplay=1&enablejsapi=1`}
            onLoad={() =>
              song.current?.contentWindow?.postMessage(
                JSON.stringify({ event: "listening", id: "ost" }),
                "*",
              )
            }
            title="아쉬운 마음인걸 (Yearning Heart), A'ST1"
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            className="jo-ost-play"
            onClick={() => setOst(true)}
            aria-label="Play Yearning Heart from the Boys Over Flowers soundtrack"
          >
            <span aria-hidden="true">♪</span>
          </button>
        )}
        <div className="jo-ost-text">
          <span className="jo-ost-kicker">The film&rsquo;s soundtrack</span>
          <span className="jo-ost-title">
            <span lang="ko">아쉬운 마음인걸</span> · Yearning Heart
          </span>
          <span className="jo-ost-sub">
            A&rsquo;ST1, from <i>Boys Over Flowers</i>. Lee Min-ho&rsquo;s
            drama, obviously <span aria-hidden="true">💘</span>
          </span>
        </div>
      </aside>

      <KoreaAlbum />

      <footer className="jo-credits">
        <p>
          Behind the film: the Sun, Moon and Five Peaks (
          <span lang="ko">일월오봉도</span>), the screen that stood behind the
          king&rsquo;s throne.
        </p>
        <p>
          Music: Yearning Heart (<span lang="ko">아쉬운 마음인걸</span>) by
          A&rsquo;ST1, from the <i>Boys Over Flowers</i> soundtrack, played from
          its official YouTube upload.
        </p>
        <NextAdventure className="jo-next" />
      </footer>
    </div>
  );
};

export default KoreaAdventure;
