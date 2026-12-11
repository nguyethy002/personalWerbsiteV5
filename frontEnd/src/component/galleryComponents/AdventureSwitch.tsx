import { NavLink } from "react-router-dom";
import "../../styles/gallery/AdventureSwitch.scss";

// Each trip is its own room under /adventure. Add new ones here.
const ROOMS = [
  { to: "/adventure", label: "Robots", icon: "🤖" },
  { to: "/adventure/kyoto", label: "Kyoto", icon: "🌅" },
  { to: "/adventure/tokyo", label: "Tokyo", icon: "🚪" },
  { to: "/adventure/vangogh", label: "Van Gogh", icon: "🌻" },
  { to: "/adventure/prince", label: "Little Prince", icon: "🌹" },
];

const AdventureSwitch = () => (
  <nav className="adventure-switch" aria-label="Adventures">
    {ROOMS.map((room) => (
      <NavLink
        key={room.to}
        to={room.to}
        end
        className={({ isActive }) => `adventure-switch-room${isActive ? " active" : ""}`}
      >
        <span aria-hidden="true">{room.icon}</span> {room.label}
      </NavLink>
    ))}
  </nav>
);

export default AdventureSwitch;
