import { useCallback, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";
import "../styles/Sidebar.sass";
import { NAV_ITEMS } from "./navItems";
import MapMenu from "./map/MapMenu";
import MiniMap from "./map/MiniMap";
import { PLACES } from "./map/places";

// The site menu: a mini map down the side (desktop) or a bottom bar (phones),
// and a full illustrated map that opens from either.
const Header = () => {
  const [mapOpen, setMapOpen] = useState(false);
  const closeMap = useCallback(() => setMapOpen(false), []);
  // the voice memo page is just black, with its own way back
  const { pathname } = useLocation();
  if (pathname.startsWith("/books/singing")) return null;

  return (
    <>
      {/* Mini map down the side on larger screens */}
      <div className="hidden md:block">
        <MiniMap onExpand={() => setMapOpen(true)} />
      </div>

      {/* Bottom bar for small screens, plus a floating map button */}
      <nav className="bottom-nav flex md:hidden" aria-label="Main">
        {NAV_ITEMS.map((item) => {
          const Art = PLACES[item.to]?.art;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => `bottom-nav-link${isActive ? " selected" : ""}`}
            >
              <span className="bottom-nav-art">{Art ? <Art /> : <Icon icon={item.icon} />}</span>
              <span className="bottom-nav-label">{item.short ?? item.label}</span>
            </NavLink>
          );
        })}
      </nav>
      <button className="map-fab md:hidden" onClick={() => setMapOpen(true)} aria-label="Open the site map" title="Map">
        <Icon icon={["fas", "map"]} />
      </button>

      <MapMenu open={mapOpen} onClose={closeMap} />
    </>
  );
};

export default Header;
