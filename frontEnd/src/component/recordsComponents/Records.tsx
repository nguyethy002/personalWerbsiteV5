import { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SONGS, Song, listenUrl } from "./Records.data";
import { useTape } from "../booksComponents/useTape";
import { Sleeve, Vinyl } from "./Sleeve";
import DiscordLink from "../globalComponents/DiscordLink";
import PixelScene from "./PixelScene";
import "../../styles/records/Records.scss";

const Turntable = ({ song, tape }: { song: Song; tape: ReturnType<typeof useTape> }) => {
  const { state, progress, play, toggle, stop } = tape;
  const [video, setVideo] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);
  const playing = state === "playing";
  const live = state === "playing" || state === "paused";
  const spinning = playing || video || (!song.take && !song.youtube);
  return (
    <article className="rc-open" key={song.id} aria-live="polite">
      <div className={`rc-deck${spinning ? " is-spinning" : ""}`}>
        <div className="rc-platter">
          <Vinyl song={song} />
        </div>
        <span className={`rc-arm${spinning ? " is-down" : ""}`} aria-hidden="true" />
      </div>
      <div className="rc-info">
        <h2 lang={song.lang}>{song.title}</h2>
        <p className="rc-artist">{song.artist}</p>
        {song.line && (
          <blockquote lang={song.lang}>“{song.line}”</blockquote>
        )}
        {(song.note || !song.line) && (
          <p className="rc-note">{song.note ?? "My note about this one is coming soon."}</p>
        )}
        <div className="rc-actions">
          {song.youtube && (
            <button
              type="button"
              className="rc-sing"
              onClick={() => {
                if (!video) stop();
                setVideo(!video);
              }}
            >
              {video ? "■ Stop the song" : "▶ Play the song"}
            </button>
          )}
          {song.take && (
            <button type="button" className="rc-sing" onClick={() => {
                setVideo(false);
                if (live) toggle();
                else play(song.take!);
              }}>
              {playing ? "Pause" : "▶ Hear me sing it"}
            </button>
          )}
          {!song.youtube && (
            <a href={listenUrl(song)} target="_blank" rel="noreferrer">
              Find it on YouTube ↗
            </a>
          )}
        </div>
        {song.take && live && (
          <div className="rc-progress" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="Listened">
            <span style={{ width: `${progress * 100}%` }} />
          </div>
        )}
      </div>
      {video && song.youtube && (
        <div className="rc-stage">
          <PixelScene id={song.id} label={`Pixel animation for ${song.title}`} player={player} />
          {/* the sound comes from here. YouTube asks for a visible player, 200px or more */}
          <iframe
            ref={player}
            src={`https://www.youtube-nocookie.com/embed/${song.youtube}?autoplay=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
            title={`${song.title} by ${song.artist} (official video)`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
    </article>
  );
};

const Records = () => {
  // the bookshelf opens a record with ?song=its-id
  const [params] = useSearchParams();
  const [openId, setOpenId] = useState(params.get("song") ?? SONGS[0].id);
  const open = SONGS.find((s) => s.id === openId) ?? SONGS[0];
  const tape = useTape();
  const pick = (s: Song) => {
    setOpenId(s.id);
    if (s.take) tape.play(s.take);
    else tape.stop();
  };

  return (
    <div className="rc-container">
      <div className="rc-wall" aria-hidden="true" />
      <header className="rc-head">
        <h1>Tea's Records</h1>
        <p>Songs I can't stop playing. Pick one to put it on the turntable.</p>
      </header>

      <Turntable key={open.id} song={open} tape={tape} />

      <div className="rc-crate">
        {SONGS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`rc-pick${s.id === open.id ? " is-open" : ""}`}
            aria-pressed={s.id === open.id}
            aria-label={`${s.title}, ${s.artist}`}
            onClick={() => pick(s)}
          >
            <Sleeve song={s} />
          </button>
        ))}
      </div>

      <div className="rc-share">
        <p>What song can't you stop playing?</p>
        <DiscordLink>Tell me on Discord</DiscordLink>
      </div>

      <p className="rc-back">
        <Link to="/books/singing">🎤 Hear me sing</Link>
        <Link to="/books">📚 Back to my bookshelf</Link>
      </p>
    </div>
  );
};

export default Records;
