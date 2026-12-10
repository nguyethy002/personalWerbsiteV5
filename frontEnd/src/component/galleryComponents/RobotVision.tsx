import React, { useEffect, useRef, useState } from "react";
import type { Direction, RobotScan } from "./Gallery.data";
import "../../styles/gallery/RobotVision.sass";

const pct = ([x, y]: [number, number]) => ({ left: `${x}%`, top: `${y}%` });

// Looping scene: I call "action", a signal flies to the robot, it obeys and answers.
// Every piece shares one 6s loop; the keyframes in RobotVision.sass set the beats.
const DirectorScene = ({ d, delay }: { d: Direction; delay: number }) => {
  const t = { animationDelay: `${delay}ms` };
  return (
    <div
      className="rv-direct"
      style={
        {
          "--fx": `${d.from[0]}%`,
          "--fy": `${d.from[1]}%`,
          "--tx": `${d.to[0]}%`,
          "--ty": `${d.to[1]}%`,
        } as React.CSSProperties
      }
    >
      <span className="rv-pulse" style={{ ...pct(d.from), ...t }} />
      <svg className="rv-signal" viewBox="0 0 100 100" preserveAspectRatio="none">
        <line
          x1={d.from[0]}
          y1={d.from[1]}
          x2={d.to[0]}
          y2={d.to[1]}
          pathLength={100}
          vectorEffect="non-scaling-stroke"
          style={t}
        />
      </svg>
      <span className="rv-spark" style={t} />
      <span className="rv-ack" style={{ ...pct(d.to), ...t }}>
        received
      </span>
      {d.sand &&
        [0, 1, 2].map((n) => (
          <span
            key={n}
            className="rv-sand"
            style={{ ...pct(d.sand!), animationDelay: `${delay + n * 400}ms` }}
          />
        ))}
      <span className="rv-bubble rv-bubble-me" style={{ ...pct(d.cmdAt), ...t }}>
        {d.cmd}
      </span>
      <span className="rv-bubble rv-bubble-bot" style={{ ...pct(d.replyAt), ...t }}>
        {d.reply}
      </span>
    </div>
  );
};

// Shows a photo the way the robot in it might see it: a scan beam reveals
// the picture, then targeting boxes lock onto what it finds.
const SCAN_MS = 1800;
const LOCK_GAP_MS = 650;

// Every piece on the wall uses this frame shape (width / height), so they line up
export const FRAME_RATIO = 2 / 3;

const RobotVision = ({
  src,
  video,
  alt,
  scan,
  focus,
  onExpand,
}: {
  src: string;
  video?: string; // plays in place of the photo, which becomes its poster
  alt: string;
  scan: RobotScan;
  focus?: [number, number]; // which part of the photo to keep when cropping, % [x, y]
  onExpand: () => void;
}) => {
  const [on, setOn] = useState(true);
  const [run, setRun] = useState(0); // bump to replay the scan
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // The video plays only while on screen
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (paused) {
      el.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // play() is refused in some power-saving modes; the poster stays then
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [paused, run]);

  const ripple = scan.reveal === "ripple";
  const origin = scan.origin ?? [50, 50];

  // Fit the photo's stage to cover the shared frame, cropping around `focus`
  const [ratio, setRatio] = useState(FRAME_RATIO);
  const [fx, fy] = (focus ?? [50, 50]).map((n) => n / 100);
  const stageStyle: React.CSSProperties =
    ratio < FRAME_RATIO
      ? // taller than the frame: full width, crop top/bottom
        { width: "100%", height: `${(FRAME_RATIO / ratio) * 100}%`, left: 0, top: `${(1 - FRAME_RATIO / ratio) * fy * 100}%` }
      : // wider than the frame: full height, crop the sides
        { height: "100%", width: `${(ratio / FRAME_RATIO) * 100}%`, top: 0, left: `${(1 - ratio / FRAME_RATIO) * fx * 100}%` };

  const lockAt = (i: number) => SCAN_MS + 200 + i * LOCK_GAP_MS;
  const direct = scan.direct;
  // The directing scene starts once every box has locked on
  const directAt = lockAt(scan.detections.length - 1) + 1200;
  const logAt = (i: number) => (i === 0 ? 0 : lockAt(i === 1 ? 1 : scan.detections.length - 1) + 300);

  const rescan = () => {
    setOn(true);
    setRun((r) => r + 1);
  };

  return (
    <div className={`rv ${on ? "rv-on" : "rv-off"}`}>
      <div className="rv-bar">
        <span>{on ? scan.unit : "HUMAN VISION"}</span>
        {on && <span className="rv-rec">● REC</span>}
      </div>

      <div className={`rv-screen ${ripple ? "rv-ripple" : ""}`} key={run}>
        {/* The stage keeps the photo's own shape, so every % position below
            stays on target; the screen crops it to the shared frame shape. */}
        <div
          className="rv-stage"
          style={{ ...stageStyle, "--ox": `${origin[0]}%`, "--oy": `${origin[1]}%` } as React.CSSProperties}
        >
        <img
          className="rv-photo"
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
        />
        {video && (
          <video
            ref={videoRef}
            className="rv-photo rv-video"
            src={video}
            poster={src}
            aria-hidden="true"
            muted
            loop
            playsInline
            preload="none"
          />
        )}
        {on && direct && (
          // A blurred "clean plate" hides the original part, then a sharp copy of
          // just that part moves on top of it.
          <>
          <img
            className="rv-plate"
            src={src}
            alt=""
            aria-hidden="true"
            style={{ clipPath: `polygon(${direct.part.clip})`, animationDelay: `${directAt}ms, ${directAt}ms` }}
          />
          <img
            className={`rv-part rv-part-${direct.part.motion}`}
            src={src}
            alt=""
            aria-hidden="true"
            style={{
              clipPath: `polygon(${direct.part.clip})`,
              transformOrigin: `${direct.part.origin[0]}% ${direct.part.origin[1]}%`,
              animationDelay: `${directAt}ms, ${directAt}ms`,
            }}
          />
          </>
        )}
        {on && (
          <div className="rv-hud" aria-hidden="true">
            <div className="rv-tint" />
            <div className="rv-lines" />
            {ripple ? (
              [0, 1, 2].map((n) => <span key={n} className="rv-ring" style={{ animationDelay: `${n * 350}ms` }} />)
            ) : (
              <div className="rv-beam" />
            )}
            {scan.detections.map((d, i) => (
              <div
                key={d.label}
                className={`rv-box ${i === scan.detections.length - 1 && d.box[2] < 12 ? "rv-box-small" : ""} ${d.box[0] + d.box[2] > 85 ? "rv-box-right" : ""}`}
                style={{
                  left: `${d.box[0]}%`,
                  top: `${d.box[1]}%`,
                  width: `${d.box[2]}%`,
                  height: `${d.box[3]}%`,
                  animationDelay: `${lockAt(i)}ms`,
                }}
              >
                <span className="rv-tag">
                  {d.label}
                  <small>{d.detail}</small>
                </span>
              </div>
            ))}
            {direct && <DirectorScene d={direct} delay={directAt} />}
          </div>
        )}
        </div>
        {on && (
          <div className="rv-hud" aria-hidden="true">
            <span className="rv-corner tl" />
            <span className="rv-corner tr" />
            <span className="rv-corner bl" />
            <span className="rv-corner br" />
          </div>
        )}
        <button className="rv-expand" onClick={onExpand} aria-label={`View ${alt} full screen`}>
          ⤢
        </button>
      </div>

      {on && (
        <div className="rv-console" key={`log-${run}`} aria-live="polite">
          {scan.log.map((line, i) => (
            <p key={line} style={{ animationDelay: `${logAt(i)}ms` }}>
              {line}
            </p>
          ))}
        </div>
      )}

      <div className="rv-controls">
        <button className="rv-toggle" aria-pressed={on} onClick={() => setOn((v) => !v)}>
          <span className="rv-switch" />
          Robot vision
        </button>
        {video && (
          <button onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play video" : "Pause video"}>
            {paused ? "▶" : "❚❚"}
          </button>
        )}
        <button className="rv-rescan" onClick={rescan}>
          ↻ Rescan
        </button>
      </div>
    </div>
  );
};

export default RobotVision;
