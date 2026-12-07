import { useState } from "react";
import Icon from "../Icon";
import { CHANNEL, FEATURED_ID, VIDEOS, Video } from "./YouTube.data";
import "../../styles/youtube/YouTube.sass";

const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
  });

// Shows a thumbnail until clicked, then swaps in the real player,
// so the page doesn't load 12 YouTube players at once.
const VideoCard = ({ video }: { video: Video }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <li className="yt-card">
      <div className="yt-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            className="yt-thumb"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${video.title}`}
          >
            <img
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
            />
            <span className="yt-play">
              <Icon icon={["fab", "youtube"]} />
            </span>
          </button>
        )}
      </div>
      <div className="yt-info">
        <h3>{video.title}</h3>
        <span>{formatDate(video.date)}</span>
      </div>
    </li>
  );
};

// Featured video first, then every other video in the list.
// YouTube starts on the first ID in `playlist`, so the featured one leads.
const featuredPlaylist = [
  FEATURED_ID,
  ...VIDEOS.map((v) => v.id).filter((id) => id !== FEATURED_ID),
].join(",");

const YouTube = () => (
  <div className="yt-container">
    <header className="yt-header">
      <img className="yt-avatar" src={CHANNEL.avatar} alt={CHANNEL.name} />
      <div className="yt-header-text">
        <h1>My YouTube</h1>
        <p>Guitar covers, fingerstyle and the occasional Valorant ace.</p>
        <div className="yt-actions">
          <a
            className="yt-subscribe"
            href={`${CHANNEL.url}?sub_confirmation=1`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon icon={["fab", "youtube"]} /> Subscribe
          </a>
          <a
            className="yt-channel"
            href={CHANNEL.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {CHANNEL.handle}
          </a>
        </div>
      </div>
    </header>

    <section className="yt-featured">
      <h2>Featured</h2>
      <div className="yt-frame">
        <iframe
          src={`https://www.youtube.com/embed/${FEATURED_ID}?playlist=${featuredPlaylist}`}
          title="Featured video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>

    <section>
      <h2>All videos</h2>
      <ul className="yt-grid">
        {VIDEOS.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </ul>
    </section>
  </div>
);

export default YouTube;
