import { useEffect, useRef, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { NavLink, useLocation } from "react-router-dom";
import "../../styles/MapMenu.sass";
import { LogoAnimated } from "../../assets";
import { NAV_ITEMS } from "../navItems";
import { Boat, Compass, Tree } from "./mapArt";
import { ISLAND, PLACES, TREES, WAVES, isCurrent, pos, trail } from "./places";

// The site menu as an illustrated map: each page is a landmark on an island,
// joined by a dotted trail, and Tea (the mug) marks the page you're on.

type Props = { open: boolean; onClose: () => void };

const MapMenu = ({ open, onClose }: Props) => {
  const { pathname } = useLocation();
  const closeRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Keep Tab inside the map while it's open
      if (e.key !== "Tab" || !sheetRef.current) return;
      const stops = sheetRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      before?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  const places = NAV_ITEMS.filter((n) => PLACES[n.to]).map((n) => ({ ...n, ...PLACES[n.to] }));

  return createPortal(
    <div
      className="map-menu"
      role="dialog"
      aria-modal="true"
      aria-labelledby="map-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="map-sheet" ref={sheetRef}>
        <header className="map-head">
          <h2 id="map-title">Tea's Map</h2>
          <p>Where to next?</p>
        </header>
        <button ref={closeRef} className="map-close" onClick={onClose} aria-label="Close the map">
          ✕
        </button>

        <svg className="map-ground" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="map-island-shadow" d={ISLAND} />
          <path className="map-island" d={ISLAND} />
          <path className="map-trail map-wide" d={trail(places.map((p) => p.wide))} />
          <path className="map-trail map-tall" d={trail(places.map((p) => p.tall))} />
        </svg>

        {WAVES.map(([w, t], i) => (
          <span key={`w${i}`} className="map-wave" style={pos(w, t)} aria-hidden="true">
            〰
          </span>
        ))}
        {TREES.map(([w, t], i) => (
          <span key={`t${i}`} className="map-tree" style={pos(w, t)} aria-hidden="true">
            <Tree />
          </span>
        ))}
        <span className="map-boat" style={pos([4, 58], [7, 93])} aria-hidden="true">
          <Boat />
        </span>
        <span className="map-compass" style={pos([93, 12], [86, 93])} aria-hidden="true">
          <Compass />
        </span>

        <nav aria-label="Site map">
          {places.map((p, i) => {
            const here = isCurrent(p.to, pathname);
            const Art = p.art;
            return (
              <NavLink
                key={p.to}
                to={p.to}
                end={p.to === "/"}
                onClick={onClose}
                className={`map-place${here ? " is-here" : ""}`}
                style={{ ...pos(p.wide, p.tall), "--i": i } as CSSProperties}
                aria-current={here ? "page" : undefined}
              >
                {here && (
                  <span className="map-you" aria-hidden="true">
                    <img src={LogoAnimated} alt="" />
                    <span>You are here</span>
                  </span>
                )}
                <span className="map-art">
                  <Art />
                </span>
                <span className="map-label">
                  <b>{p.label}</b>
                  <small>{p.name}</small>
                </span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>,
    document.body
  );
};

export default MapMenu;
