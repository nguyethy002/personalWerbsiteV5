import { useState } from "react";

// The photo just taken in the booth: save it, send it to Tea, or retake.
const MAX_NAME = 40;
const MAX_NOTE = 200;

type SendState = "idle" | "sending" | "sent" | "error";

type Props = { photo: Blob; url: string; onClose: () => void };

const SnapshotReview = ({ photo, url, onClose }: Props) => {
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [state, setState] = useState<SendState>("idle");

  const save = () => {
    const a = document.createElement("a");
    a.href = url;
    a.download = "tea-bot-me.jpg";
    a.click();
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      const { sendPhoto } = await import("../../firebase");
      await sendPhoto(photo, { name, note });
      setState("sent");
    } catch {
      setState("error");
    }
  };

  return (
    <section className="rm-review" aria-label="Your snapshot">
      <img src={url} alt="Your tea-bot snapshot" />

      {state === "sent" ? (
        <div className="rm-sent" role="status">
          <p className="rm-sent-title">Sent! 💌</p>
          <p>Thank you{name.trim() ? `, ${name.trim()}` : ""}! Tea will love it.</p>
          <div className="rm-review-actions">
            <button type="button" onClick={save}>💾 Save a copy</button>
            <button type="button" className="rm-secondary" onClick={onClose}>Take another</button>
          </div>
        </div>
      ) : (
        <form className="rm-send" onSubmit={send}>
          <p className="rm-send-title">Send it to Tea?</p>
          <label>
            <span>Your name <em>(optional)</em></span>
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={MAX_NAME} autoComplete="nickname" />
          </label>
          <label>
            <span>A note <em>(optional)</em></span>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={MAX_NOTE} rows={2} />
          </label>
          <p className="rm-send-fine">Only Tea can see photos you send. Nothing is shared publicly.</p>
          {state === "error" && (
            <p className="rm-send-error" role="alert">
              Couldn't send it. Check your connection and try again.
            </p>
          )}
          <div className="rm-review-actions">
            <button type="submit" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "💌 Send it to Tea"}
            </button>
            <button type="button" className="rm-secondary" onClick={save}>💾 Save</button>
            <button type="button" className="rm-secondary" onClick={onClose}>Retake</button>
          </div>
        </form>
      )}
    </section>
  );
};

export default SnapshotReview;
