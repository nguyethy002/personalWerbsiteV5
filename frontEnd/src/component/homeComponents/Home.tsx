import { useEffect, useRef, useState } from "react";
import "../../styles/home/Home.sass";

// Browsers block sound until the visitor interacts with the page, so the song
// starts muted and gets unmuted on the first click, tap or key press.
const sendToPlayer = (frame: HTMLIFrameElement | null, func: string) => {
  frame?.contentWindow?.postMessage(
    JSON.stringify({ event: "command", func, args: [] }),
    "https://www.youtube.com"
  );
};

const Home = () => {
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
          <div className="name type-writer">
            <div className="typed">
              <h1>Hello, I'm</h1>
              <h1>Tea Nguyen.</h1>
            </div>
          </div>
          <h2>
            <span className="typed">Software engineer by trade, biophile at heart.</span>
          </h2>
          <p>When I'm not writing code, I'm playing guitar, gaming, wandering outdoors or making art.</p>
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
