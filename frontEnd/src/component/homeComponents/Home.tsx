import { useEffect, useRef, useState } from "react";
import "../../styles/home/Home.sass";
import DiscordLink from "../globalComponents/DiscordLink";
import { TypedText, useTypewriter, type TypeLine } from "./Typewriter";

// Browsers block sound until the visitor interacts with the page, so the song
// starts muted and gets unmuted on the first click, tap or key press.
const sendToPlayer = (frame: HTMLIFrameElement | null, func: string) => {
  frame?.contentWindow?.postMessage(
    JSON.stringify({ event: "command", func, args: [] }),
    "https://www.youtube.com"
  );
};

const INTRO: TypeLine[] = [
  { text: "Hello, I'm", speed: 90, pauseAfter: 250 },
  { text: "Tea Nguyen.", speed: 90, pauseAfter: 600 },
  { text: "Software engineer by trade, biophile at heart.", speed: 45, pauseAfter: 500 },
  {
    text: "When I'm not writing code, I'm playing guitar, gaming, wandering outdoors or making art.",
    speed: 25,
    pauseAfter: 0,
  },
];

const Home = () => {
  const { shown, active } = useTypewriter(INTRO);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    const turnOnSound = () => {
      sendToPlayer(playerRef.current, "unMute");
      sendToPlayer(playerRef.current, "playVideo");
      setSoundOn(true);
      events.forEach((e) => document.removeEventListener(e, turnOnSound));
    };
    events.forEach((e) => document.addEventListener(e, turnOnSound));
    return () => events.forEach((e) => document.removeEventListener(e, turnOnSound));
  }, []);

  return (
    <div className="home-container">
      <div className="home">
        <div className="content">
          <div className="name">
            <div className="typed">
              <h1>
                <TypedText text={INTRO[0].text} count={shown[0]} caret={active === 0} />
              </h1>
              <h1>
                <TypedText text={INTRO[1].text} count={shown[1]} caret={active === 1} />
              </h1>
            </div>
          </div>
          <h2>
            <TypedText text={INTRO[2].text} count={shown[2]} caret={active === 2} />
          </h2>
          <p>
            <TypedText text={INTRO[3].text} count={shown[3]} caret={active === 3} />
          </p>
          <figure className="song-frame">
            <span className="song-leaf song-leaf-tl" aria-hidden="true">🌿</span>
            <span className="song-leaf song-leaf-br" aria-hidden="true">🌿</span>
            <div className="song-mat">
              <iframe
                ref={playerRef}
                width="320"
                height="180"
                src={`https://www.youtube.com/embed/tBSthP5LTZU?autoplay=1&mute=1&loop=1&playlist=tBSthP5LTZU&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
                title="Always With Me - Spirited Away"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <figcaption>♪ Always With Me · Spirited Away</figcaption>
          </figure>
          <p className="home-discord">
            <DiscordLink>Join my Discord</DiscordLink>
          </p>
          {!soundOn && (
            <p className="song-hint" role="status">
              🔊 Tap anywhere to turn on the music
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
