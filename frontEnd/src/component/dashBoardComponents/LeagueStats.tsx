import { useEffect, useState } from "react";

// League tab of the Gaming card: live rank and last games, from the league
// function (served at /api/league, official Riot Games API). If the stats
// can't load, the tab still links to the op.gg profile.
const RIOT_ID = "Con le le#bethy";
const OPGG = "https://op.gg/lol/summoners/na/Con%20le%20le-bethy";

type Rank = {
  tier: string;
  lp: number;
  wins: number;
  losses: number;
  crest: string;
};
type Game = {
  champion: string;
  championIcon: string | null;
  kills: number;
  deaths: number;
  assists: number;
  cs: number;
  won: boolean;
  queue: string;
  minutes: number;
};
type Stats = {
  level: number;
  solo: Rank | null;
  flex: Rank | null;
  recent: Game[];
  summary: { wins: number; games: number; kda: number };
};

// Short queue names so the row fits the card
const SHORT: Record<string, string> = {
  "Ranked Solo/Duo": "Solo",
  "Ranked Flex": "Flex",
  "Normal Draft": "Draft",
  "Normal Blind": "Blind",
  Quickplay: "Quick",
};

const winRate = (r: Rank) =>
  Math.round((r.wins / Math.max(1, r.wins + r.losses)) * 100);

const LeagueStats = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/api/league")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((s: Stats) => live && setStats(s))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  const main = stats?.solo ?? stats?.flex;

  return (
    <div className="game-panel">
      <h3 className="sr-only">League of Legends</h3>

      {stats ? (
        <>
          <div className="val-rank">
            {main && <img src={main.crest} alt="" width={56} height={56} />}
            <div>
              <p className="val-tier">{main?.tier ?? "Unranked"}</p>
              <p className="val-rr">
                {main
                  ? `${main.lp} LP · ${main.wins}W–${main.losses}L (${winRate(main)}%)`
                  : `Level ${stats.level}`}
              </p>
            </div>
          </div>
          {stats.solo && stats.flex && (
            <p className="val-peak">
              Flex:
              <img src={stats.flex.crest} alt="" width={24} height={24} />
              {stats.flex.tier}, {stats.flex.lp} LP
            </p>
          )}

          {stats.recent.length > 0 && (
            <>
              <p className="val-summary">
                Last {stats.summary.games} games: {stats.summary.wins}W–
                {stats.summary.games - stats.summary.wins}L ·{" "}
                {stats.summary.kda} KDA
              </p>
              <ul className="val-matches" aria-label="Recent League games">
                {stats.recent.map((g, i) => (
                  <li
                    key={i}
                    className={g.won ? "win" : "loss"}
                    title={`${g.queue} · ${g.minutes} min · ${g.cs} CS`}
                  >
                    {g.championIcon ? (
                      <img
                        src={g.championIcon}
                        alt={g.champion}
                        width={32}
                        height={32}
                      />
                    ) : (
                      <span />
                    )}
                    <span className="val-map">{SHORT[g.queue] ?? g.queue}</span>
                    <span
                      className="val-kda"
                      aria-label={`${g.kills} kills, ${g.deaths} deaths, ${g.assists} assists`}
                    >
                      {g.kills}/{g.deaths}/{g.assists}
                    </span>
                    <span className="val-result">
                      <span className="sr-only">
                        {g.won ? "Won" : "Lost"} in {g.minutes} minutes
                      </span>
                      <span aria-hidden="true">{g.won ? "W" : "L"}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      ) : failed ? (
        <p>Climbing the ladder one game at a time. Add me: {RIOT_ID}</p>
      ) : (
        <p className="val-loading" role="status">
          Loading my League stats…
        </p>
      )}

      <a className="val-link" href={OPGG} target="_blank" rel="noreferrer">
        {RIOT_ID} on op.gg
        <span aria-hidden="true"> ↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
};

export default LeagueStats;
