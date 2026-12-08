import { KeyboardEvent, useRef, useState } from "react";
import { Card } from "..";
import ValorantStats from "./ValorantStats";
import LeagueStats from "./LeagueStats";

// Gaming card on the About page: live Valorant and League stats in tabs.
const TABS = [
  { id: "valorant", label: "Valorant", Panel: ValorantStats },
  { id: "league", label: "League", Panel: LeagueStats },
] as const;

const GamingCard = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern)
  const onKey = (e: KeyboardEvent) => {
    const last = TABS.length - 1;
    const next =
      e.key === "ArrowRight"
        ? active === last
          ? 0
          : active + 1
        : e.key === "ArrowLeft"
          ? active === 0
            ? last
            : active - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <Card
      title="Gaming"
      content={
        <div className={`gaming ${TABS[active].id}`}>
          <div
            className="game-tabs"
            role="tablist"
            aria-label="Games"
            onKeyDown={onKey}
          >
            {TABS.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-controls={`panel-${t.id}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
              >
                {t.label}
              </button>
            ))}
          </div>
          {TABS.map(({ id, Panel }, i) => (
            <div
              key={id}
              id={`panel-${id}`}
              role="tabpanel"
              aria-labelledby={`tab-${id}`}
              hidden={active !== i}
            >
              <Panel />
            </div>
          ))}
          <p className="val-legal">
            Made under Riot Games' "Legal Jibber Jabber" policy using assets
            owned by Riot Games. Riot Games does not endorse or sponsor this
            project.
          </p>
        </div>
      }
    />
  );
};

export default GamingCard;
