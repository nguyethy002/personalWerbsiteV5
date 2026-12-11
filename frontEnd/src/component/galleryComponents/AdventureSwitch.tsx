import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import { ROOMS } from "./Adventures.data";
import "../../styles/gallery/AdventureSwitch.scss";

const Rooms = () => (
  <>
    {ROOMS.map((room) => (
      <NavLink
        key={room.to}
        to={room.to}
        end
        className={({ isActive }) =>
          `adventure-switch-room${isActive ? " active" : ""}`
        }
      >
        <span aria-hidden="true">{room.icon}</span>{" "}
        <span className="adventure-switch-name">{room.label}</span>
      </NavLink>
    ))}
  </>
);

// The tabs in the page's entrance. Once they scroll away, a copy follows along
// at the top of the screen, so every adventure is one tap away.
const AdventureSwitch = () => {
  const ref = useRef<HTMLElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) =>
      setGone(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <nav ref={ref} className="adventure-switch" aria-label="Adventures">
        <Rooms />
      </nav>
      {gone &&
        createPortal(
          <nav
            className="adventure-switch is-floating"
            aria-label="Switch adventure"
          >
            <Rooms />
          </nav>,
          document.body,
        )}
    </>
  );
};

export default AdventureSwitch;
