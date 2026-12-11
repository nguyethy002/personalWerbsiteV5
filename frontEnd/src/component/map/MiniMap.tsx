import type { CSSProperties } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "../../styles/MiniMap.sass";
import { LogoAnimated } from "../../assets";
import { NAV_ITEMS } from "../navItems";
import { Tree } from "./mapArt";
import { PLACES, isCurrent, trail, type Pos } from "./places";

// The side bar as a little map: the same landmarks as the full map, stacked
// down a tall island. Click a landmark to go there; "Full map" opens the big one.

// A tall island that fills the side panel
const MINI_ISLAND =
  "M20,3 C40,0 68,2 82,5 C95,9 93,22 90,33 C97,45 90,57 93,69 C97,84 89,96 70,97 C52,99 34,98 21,96 C7,93 5,80 9,68 C3,56 10,45 7,33 C4,21 5,7 20,3 Z";

const MINI_TREES: Pos[] = [
  [72, 8],
  [22, 20],
  [80, 31],
  [20, 42],
  [80, 53],
  [20, 65],
  [78, 76],
];

const at = ([x, y]: Pos) => ({ left: `${x}%`, top: `${y}%` }) as CSSProperties;

type Props = { onExpand: () => void };

const MiniMap = ({ onExpand }: Props) => {
  const { pathname } = useLocation();
  const places = NAV_ITEMS.filter((n) => PLACES[n.to]).map((n) => ({ ...n, ...PLACES[n.to] }));

  return (
    <aside className="mini-map">
      <p className="mm-title">Tea's Map</p>
      <div className="mm-land">
        <svg className="mm-ground" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="mm-island" d={MINI_ISLAND} />
          <path className="mm-trail" d={trail(places.map((p) => p.mini))} />
        </svg>
        {MINI_TREES.map((p, i) => (
          <span key={i} className="mm-tree" style={at(p)} aria-hidden="true">
            <Tree />
          </span>
        ))}
        <nav aria-label="Site map">
          {places.map((p) => {
            const here = isCurrent(p.to, pathname);
            const Art = p.art;
            return (
              <NavLink
                key={p.to}
                to={p.to}
                end={p.to === "/"}
                className={`mm-place${here ? " is-here" : ""}`}
                style={at(p.mini)}
                title={`${p.label}: ${p.name}`}
                aria-current={here ? "page" : undefined}
              >
                {here && <img className="mm-you" src={LogoAnimated} alt="" aria-hidden="true" />}
                <span className="mm-art">
                  <Art />
                </span>
                <span className="mm-label">{p.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
      <button className="mm-expand" onClick={onExpand}>
        <span aria-hidden="true">🗺</span> Full map
      </button>
    </aside>
  );
};

export default MiniMap;
