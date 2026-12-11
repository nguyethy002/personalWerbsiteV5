import { Link, useLocation } from "react-router-dom";
import { ROOMS } from "./Adventures.data";

// The button at the end of each adventure: on to the next one, and from the
// last one around to the first.
const NextAdventure = ({ className }: { className: string }) => {
  const { pathname } = useLocation();
  const here = ROOMS.findIndex((room) => room.to === pathname);
  const next = ROOMS[(here + 1) % ROOMS.length];
  return (
    <Link to={next.to} className={className}>
      next stop: {next.label} <span aria-hidden="true">{next.icon} →</span>
    </Link>
  );
};

export default NextAdventure;
