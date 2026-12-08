import { useCallback, useEffect, useRef, useState } from "react";
import "../../styles/gallery/RobotMode.sass";
import { drawTeaBot, type Face } from "./teaBot";
import SnapshotReview from "./SnapshotReview";
import exampleShot from "../../assets/tea-bot-example.jpg";

// "Turn me into a robot": the visitor's camera feed with an original robot
// helmet that follows their face. Everything runs in the browser; no video
// leaves the device. The face tracker only loads when the button is tapped.

const MEDIAPIPE_VERSION = "1.3.0";
const WASM_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/wasm`;
const MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite";
const HAND_MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";
const SUIT_UP_MS = 2600; // the armor assembles piece by piece
const HOLD_MS = 5000; // how long to hold a finger on "Turn me"
const SHOT_COUNT = 3; // snapshot counts 1, 2, 3, then takes the picture

type Status = "idle" | "starting" | "ready" | "suited" | "error";
type HandTracker = {
  detectForVideo: (v: HTMLVideoElement, t: number) => { landmarks: { x: number; y: number }[][] };
  close: () => void;
};

type Detector = {
  detectForVideo: (
    v: HTMLVideoElement,
    t: number
  ) => {
    detections: {
      boundingBox?: { originX: number; originY: number; width: number; height: number };
      keypoints: { x: number; y: number }[];
    }[];
  };
  close: () => void;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

const RobotMode = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const faceTrackerRef = useRef<Detector | null>(null);
  const handTrackerRef = useRef<HandTracker | null>(null);
  const rafRef = useRef(0);
  const faceRef = useRef<Face | null>(null);
  const tipRef = useRef<{ x: number; y: number } | null>(null); // fingertip, canvas px
  const pointerOnRef = useRef(false); // mouse hover / finger press on the button
  const holdRef = useRef(0); // 0..1 progress toward HOLD_MS
  const lastRef = useRef(0);
  const suitedAtRef = useRef(0);
  const statusRef = useRef<Status>("idle");
  const [status, setStatusState] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [count, setCount] = useState(5);
  const [shotCount, setShotCount] = useState<number | null>(null); // 1..3 while counting
  const [flash, setFlash] = useState(false);
  const shotTimerRef = useRef(0);
  const [shot, setShot] = useState<{ photo: Blob; url: string } | null>(null);

  const setStatus = (s: Status) => {
    statusRef.current = s;
    setStatusState(s);
  };

  const cancelShot = useCallback(() => {
    clearTimeout(shotTimerRef.current);
    setShotCount(null);
    setFlash(false);
  }, []);

  const stop = useCallback(() => {
    cancelShot();
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    faceTrackerRef.current?.close();
    handTrackerRef.current?.close();
    faceTrackerRef.current = null;
    handTrackerRef.current = null;
    faceRef.current = null;
    holdRef.current = 0;
    statusRef.current = "idle";
    setStatusState("idle");
  }, [cancelShot]);

  useEffect(() => stop, [stop]);

  // Is a canvas point inside the on-screen "Turn me" button?
  const overButton = (canvas: HTMLCanvasElement, p: { x: number; y: number }) => {
    const btn = buttonRef.current;
    if (!btn) return false;
    const c = canvas.getBoundingClientRect();
    // canvas is shown with object-fit: cover; map canvas px -> screen px
    const scale = Math.max(c.width / canvas.width, c.height / canvas.height);
    const sx = c.left + (c.width - canvas.width * scale) / 2 + p.x * scale;
    const sy = c.top + (c.height - canvas.height * scale) / 2 + p.y * scale;
    const b = btn.getBoundingClientRect();
    const pad = 12; // a little forgiving
    return sx > b.left - pad && sx < b.right + pad && sy > b.top - pad && sy < b.bottom + pad;
  };

  const loop = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(loop);
      return;
    }
    const W = video.videoWidth;
    const H = video.videoHeight;
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    const ctx = canvas.getContext("2d")!;
    const now = performance.now();
    // Cap each step so a stalled frame (slow device, tab switch) can't skip the countdown
    const dt = lastRef.current ? Math.min(now - lastRef.current, 250) : 16;
    lastRef.current = now;
    const suited = statusRef.current === "suited";

    // Mirror like a selfie camera
    ctx.save();
    ctx.translate(W, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, W, H);
    ctx.restore();

    if (!suited) {
      // Track the index fingertip and see if it rests on the button
      const hand = handTrackerRef.current?.detectForVideo(video, now).landmarks[0];
      const tip = hand?.[8];
      tipRef.current = tip ? { x: W - tip.x * W, y: tip.y * H } : null;
      const fingerOn = !!tipRef.current && overButton(canvas, tipRef.current);
      const on = fingerOn || pointerOnRef.current;
      holdRef.current = on ? Math.min(1, holdRef.current + dt / HOLD_MS) : Math.max(0, holdRef.current - dt / 400);
      buttonRef.current?.style.setProperty("--p", String(holdRef.current));
      buttonRef.current?.classList.toggle("is-held", on);
      const left = Math.ceil((1 - holdRef.current) * (HOLD_MS / 1000));
      setCount((c) => (c === left ? c : left));

      // Glowing fingertip cursor
      if (tipRef.current) {
        const { x, y } = tipRef.current;
        ctx.save();
        ctx.fillStyle = fingerOn ? "#5eead4" : "#f9a8d4";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(x, y, W / 70, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (holdRef.current >= 1) {
        suitedAtRef.current = now;
        faceRef.current = null;
        setStatus("suited");
      }
    } else {
      const suit = (now - suitedAtRef.current) / SUIT_UP_MS;
      ctx.fillStyle = "rgba(8, 47, 73, 0.18)"; // cool robot-vision wash
      ctx.fillRect(0, 0, W, H);

      let target: Face | null = null;
      const det = faceTrackerRef.current?.detectForVideo(video, now).detections[0];
      if (det?.boundingBox) {
        const b = det.boundingBox;
        const [re, le] = det.keypoints; // right eye, left eye (normalized)
        const roll = re && le ? -Math.atan2((le.y - re.y) * H, (le.x - re.x) * W) : 0;
        target = { x: W - (b.originX + b.width / 2), y: b.originY + b.height * 0.42, w: b.width, roll };
      } else if (!faceTrackerRef.current) {
        target = { x: W / 2, y: H * 0.45, w: W * 0.28, roll: 0 }; // no tracker: center
      }
      if (target) {
        const f = faceRef.current;
        faceRef.current = f
          ? { x: lerp(f.x, target.x, 0.45), y: lerp(f.y, target.y, 0.45), w: lerp(f.w, target.w, 0.3), roll: lerp(f.roll, target.roll, 0.35) }
          : target;
      }
      if (faceRef.current) {
        drawTeaBot(ctx, faceRef.current, now, suit);
      } else {
        ctx.fillStyle = "#5eead4";
        ctx.font = `bold ${Math.round(W / 28)}px ui-monospace, Consolas, monospace`;
        ctx.textAlign = "center";
        ctx.fillText("LOOK AT THE CAMERA…", W / 2, H / 2);
      }
      // Scan beam, then a flash when the suit locks on
      if (suit < 0.7) {
        ctx.fillStyle = "rgba(94, 234, 212, 0.9)";
        ctx.shadowColor = "#5eead4";
        ctx.shadowBlur = 20;
        ctx.fillRect(0, ease(suit / 0.7) * H - 2, W, 4);
        ctx.shadowBlur = 0;
      }
      if (suit > 0.95 && suit < 1.25) {
        ctx.fillStyle = `rgba(255, 255, 255, ${0.6 * (1 - (suit - 0.95) / 0.3)})`;
        ctx.fillRect(0, 0, W, H);
      }
    }
    rafRef.current = requestAnimationFrame(loop);
  }, []);

  // Step 1: ask for the camera
  const allowCamera = async () => {
    setError("");
    setStatus("starting");
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setError("Your browser only allows the camera on a secure (https) page. Open the site with https:// and try again.");
      setStatus("error");
      return;
    }
    let stream: MediaStream;
    try {
      // A nice front camera first; some webcams refuse those settings, so fall back to any camera
      stream = await navigator.mediaDevices
        .getUserMedia({ video: { facingMode: "user", width: { ideal: 960 }, height: { ideal: 720 } }, audio: false })
        .catch((e: DOMException) => {
          if (e.name === "NotAllowedError" || e.name === "SecurityError") throw e;
          return navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        });
    } catch (e) {
      const err = e as DOMException;
      const messages: Record<string, string> = {
        NotAllowedError: "Camera access was blocked. Click the camera icon in the address bar, allow it, and try again.",
        SecurityError: "Camera access was blocked. Click the camera icon in the address bar, allow it, and try again.",
        NotReadableError: "Your camera is busy. Close other apps using it (Zoom, Teams, Camera…) and try again.",
        NotFoundError: "No camera was found. Check that it's plugged in and turned on.",
        OverconstrainedError: "Your camera didn't accept the video settings. Try another browser.",
      };
      setError(messages[err?.name] ?? `Couldn't start the camera (${err?.name || "unknown error"}: ${err?.message || ""}).`);
      setStatus("error");
      return;
    }
    streamRef.current = stream;
    const video = videoRef.current!;
    video.srcObject = stream;
    await video.play().catch(() => undefined); // frames still arrive if play() is refused

    // Step 2: show the live video with the "Turn me" button right away,
    // and load the hand + face trackers in the background.
    holdRef.current = 0;
    setStatus("ready");
    rafRef.current = requestAnimationFrame(loop);
    try {
      const { FaceDetector, HandLandmarker, FilesetResolver } = await import("@mediapipe/tasks-vision");
      const vision = await FilesetResolver.forVisionTasks(WASM_URL);
      const [hands, faces] = await Promise.all([
        HandLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: HAND_MODEL_URL, delegate: "GPU" },
          runningMode: "VIDEO",
          numHands: 1,
        }),
        FaceDetector.createFromOptions(vision, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate: "GPU" },
          runningMode: "VIDEO",
        }),
      ]);
      if (!streamRef.current) {
        hands.close();
        faces.close();
        return;
      }
      handTrackerRef.current = hands as unknown as HandTracker;
      faceTrackerRef.current = faces as unknown as Detector;
    } catch {
      // Without trackers, mouse/touch hold still works and the helmet sits centered
    }
  };

  const turnBack = () => {
    cancelShot();
    holdRef.current = 0;
    faceRef.current = null;
    setStatus("ready");
  };

  // Grab the current frame for review (save / send it to Tea / retake)
  const snapshot = () => {
    canvasRef.current?.toBlob(
      (photo) => {
        if (!photo) return;
        setShot((old) => {
          if (old) URL.revokeObjectURL(old.url);
          return { photo, url: URL.createObjectURL(photo) };
        });
      },
      "image/jpeg",
      0.9
    );
  };

  const closeShot = () => {
    setShot((old) => {
      if (old) URL.revokeObjectURL(old.url);
      return null;
    });
  };

  // Count 1, 2, 3 on screen (not on the canvas, so it isn't in the photo), then snap
  const startShot = () => {
    if (shotCount !== null) return;
    closeShot();
    const tick = (n: number) => {
      if (n > SHOT_COUNT) {
        setShotCount(null);
        snapshot();
        setFlash(true);
        shotTimerRef.current = window.setTimeout(() => setFlash(false), 400);
        return;
      }
      setShotCount(n);
      shotTimerRef.current = window.setTimeout(() => tick(n + 1), 1000);
    };
    tick(1);
  };

  const live = status === "ready" || status === "suited";

  return (
    <section className="robot-mode" aria-labelledby="robot-mode-title">
      <div className="rm-copy">
        <span className="rm-kicker">Interactive</span>
        <h2 id="robot-mode-title">Your turn</h2>
        <p>Step into the exhibit and become a robot.</p>
        <p className="rm-invite">📸 Then snap a photo and send it to me. I'd love to see you! 💌</p>
      </div>

      {!live && (
        <figure className="rm-example">
          <img src={exampleShot} alt="Example snapshot: Tea in the tea-bot suit, making a peace sign" loading="lazy" />
          <figcaption>Example snapshot ✌️</figcaption>
        </figure>
      )}

      <div className={`rm-stage ${live ? "rm-live" : ""}`}>
        <video ref={videoRef} playsInline muted />
        <canvas ref={canvasRef} aria-label="Your camera" />

        {!live && (
          <div className="rm-cover">
            <button className="rm-go" onClick={allowCamera} disabled={status === "starting"}>
              {status === "starting" ? "Waiting for camera…" : "📷 Allow camera"}
            </button>
            <p className="rm-note">
              {error || "Nothing is recorded or uploaded; your video stays on your device."}
            </p>
          </div>
        )}

        {status === "ready" && (
          <>
            <button
              ref={buttonRef}
              className="rm-turn"
              onPointerEnter={() => (pointerOnRef.current = true)}
              onPointerDown={() => (pointerOnRef.current = true)}
              onPointerLeave={() => (pointerOnRef.current = false)}
              onPointerUp={(e) => e.pointerType !== "mouse" && (pointerOnRef.current = false)}
              onPointerCancel={() => (pointerOnRef.current = false)}
              onContextMenu={(e) => e.preventDefault()}
              aria-label="Turn me into a robot: hold your finger on this button for 5 seconds"
            >
              <svg className="rm-turn-ring" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="46" pathLength={100} />
              </svg>
              <span className="rm-turn-label">Turn me</span>
              <span className="rm-turn-count">{count}</span>
            </button>
            <p className="rm-hint">☝️ Hold your finger over the button for 5 seconds</p>
          </>
        )}

        {shotCount !== null && (
          <div className="rm-count" key={shotCount} role="status" aria-live="assertive">
            {shotCount}
          </div>
        )}
        {flash && <div className="rm-flash" aria-hidden="true" />}

        {status === "suited" && (
          <div className="rm-hud" aria-hidden="true">
            <span>TEA-BOT ONLINE</span>
            <span>{faceTrackerRef.current ? "FACE LOCK ●" : "MANUAL FIT"}</span>
          </div>
        )}
      </div>

      {live && (
        <div className="rm-actions">
          {status === "suited" && (
            <button onClick={startShot} disabled={shotCount !== null}>
              {shotCount !== null ? "Say tea! 🍵" : "📸 Snapshot"}
            </button>
          )}
          {status === "suited" && <button onClick={turnBack}>Turn back</button>}
          <button onClick={stop}>Camera off</button>
        </div>
      )}

      {status === "suited" && !shot && (
        <p className="rm-nudge">Looking good! Take a snapshot and send it to me 💌</p>
      )}

      {shot && <SnapshotReview photo={shot.photo} url={shot.url} onClose={closeShot} />}
    </section>
  );
};

export default RobotMode;
