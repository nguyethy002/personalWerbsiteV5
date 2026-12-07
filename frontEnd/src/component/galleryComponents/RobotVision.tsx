import React, { useState } from "react";
import type { RobotScan } from "./Gallery.data";
import "../../styles/gallery/RobotVision.sass";

// Shows a photo the way the robot in it might see it: a scan beam reveals
// the picture, then targeting boxes lock onto what it finds.
const SCAN_MS = 1800;
const LOCK_GAP_MS = 650;

const RobotVision = ({
  src,
  alt,
  scan,
  onExpand,
}: {
  src: string;
  alt: string;
  scan: RobotScan;
  onExpand: () => void;
}) => {
  const [on, setOn] = useState(true);
  const [run, setRun] = useState(0); // bump to replay the scan
  const ripple = scan.reveal === "ripple";
  const origin = scan.origin ?? [50, 50];

  const lockAt = (i: number) => SCAN_MS + 200 + i * LOCK_GAP_MS;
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

      <div
        className={`rv-screen ${ripple ? "rv-ripple" : ""}`}
        key={run}
        style={{ "--ox": `${origin[0]}%`, "--oy": `${origin[1]}%` } as React.CSSProperties}
      >
        <img className="rv-photo" src={src} alt={alt} loading="lazy" />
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
          Robot vision {on ? "on" : "off"}
        </button>
        <button className="rv-rescan" onClick={rescan}>
          ↻ Rescan
        </button>
      </div>
    </div>
  );
};

export default RobotVision;
