import { useEffect, useState } from "react";

// Valorant tab of the Gaming card: live rank and last competitive games, from the valorant function
// (served at /api/valorant). If the stats can't load, the card still links to
// the tracker profile.
const RIOT_ID = "Con le le#bethy";
const TRACKER = `https://tracker.gg/valorant/profile/riot/${encodeURIComponent(RIOT_ID)}/overview`;

type Tier = { name?: string; icon?: string };
type Match = {
  map: string;
  agent: string;
  agentIcon: string | null;
  kills: number;
  deaths: number;
  assists: number;
  won: boolean;
  score: string;
  startedAt: string | null;
};
type Stats = {
  rank: Tier & { rr: number; lastChange: number };
  peak: Tier & { season: string | null };
  recent: Match[];
  summary: { wins: number; games: number; kd: number };
};

const ago = (iso: string | null) => {
  if (!iso) return "";
  const h = Math.round((Date.now() - new Date(iso).getTime()) / 36e5);
  if (h < 1) return "just now";
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "yesterday" : `${d} days ago`;
};

const ValorantStats = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/api/valorant")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((s: Stats) => live && setStats(s))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  const change = stats?.rank.lastChange ?? 0;

  return (
    <div className="game-panel">
      <h3 className="sr-only">Valorant</h3>

      {stats ? (
        <>
          <div className="val-rank">
            {stats.rank.icon && (
              <img src={stats.rank.icon} alt="" width={56} height={56} />
            )}
            <div>
              <p className="val-tier">{stats.rank.name ?? "Unranked"}</p>
              <p className="val-rr">
                {stats.rank.rr} RR
                {change !== 0 && (
                  <span className={change > 0 ? "val-up" : "val-down"}>
                    {" "}
                    ({change > 0 ? "+" : "−"}
                    {Math.abs(change)} last game)
                  </span>
                )}
              </p>
            </div>
          </div>
          {stats.peak.name && (
            <p className="val-peak">
              Peak:
              {stats.peak.icon && (
                <img src={stats.peak.icon} alt="" width={24} height={24} />
              )}
              {stats.peak.name}
            </p>
          )}

          {stats.recent.length > 0 && (
            <>
              <p className="val-summary">
                Last {stats.summary.games} competitive: {stats.summary.wins}W–
                {stats.summary.games - stats.summary.wins}L · {stats.summary.kd}{" "}
                K/D
              </p>
              <ul className="val-matches" aria-label="Recent competitive games">
                {stats.recent.map((m, i) => (
                  <li
                    key={`${m.startedAt}-${i}`}
                    className={m.won ? "win" : "loss"}
                    title={ago(m.startedAt)}
                  >
                    {m.agentIcon ? (
                      <img
                        src={m.agentIcon}
                        alt={m.agent}
                        width={32}
                        height={32}
                      />
                    ) : (
                      <span />
                    )}
                    <span className="val-map">{m.map}</span>
                    <span
                      className="val-kda"
                      aria-label={`${m.kills} kills, ${m.deaths} deaths, ${m.assists} assists`}
                    >
                      {m.kills}/{m.deaths}/{m.assists}
                    </span>
                    <span className="val-result">
                      <span className="sr-only">{m.won ? "Won" : "Lost"} </span>
                      {m.score}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      ) : failed ? (
        <p>Ranked grind, one round at a time. Add me: {RIOT_ID}</p>
      ) : (
        <p className="val-loading" role="status">
          Loading my Valorant stats…
        </p>
      )}

      <a className="val-link" href={TRACKER} target="_blank" rel="noreferrer">
        {RIOT_ID} on tracker.gg
        <span aria-hidden="true"> ↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <p className="val-legal">Valorant stats via HenrikDev.</p>
    </div>
  );
};

export default ValorantStats;
