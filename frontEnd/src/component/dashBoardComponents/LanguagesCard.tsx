import { useEffect, useState } from "react";
import { Card } from "..";

// Live Duolingo stats, from the duolingo function (served at /api/duolingo).
// If the stats can't load, the card still links to the profile.
const PROFILE = "https://www.duolingo.com/profile/tea34999";

type Course = { title: string; language: string; xp: number };
type Stats = { streak: number; totalXp: number; courses: Course[] };

const FLAGS: Record<string, string> = {
  ja: "🇯🇵",
  ko: "🇰🇷",
  zh: "🇨🇳",
  es: "🇪🇸",
  fr: "🇫🇷",
  de: "🇩🇪",
  it: "🇮🇹",
  vi: "🇻🇳",
  en: "🇺🇸",
};

const fmt = (n: number) => n.toLocaleString("en-US");

const LanguagesCard = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/api/duolingo")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((s: Stats) => live && setStats(s))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  const top = Math.max(1, ...(stats?.courses.map((c) => c.xp) ?? [1]));

  return (
    <Card
      title="Languages"
      content={
        <div className="languages">
          <h3>Learning on Duolingo</h3>

          {stats ? (
            <>
              <div className="duo-stats">
                <p className="duo-stat">
                  <span aria-hidden="true">🔥</span>
                  <b>{fmt(stats.streak)}</b> day streak
                </p>
                <p className="duo-stat">
                  <span aria-hidden="true">⚡</span>
                  <b>{fmt(stats.totalXp)}</b> total XP
                </p>
              </div>
              <ul className="duo-courses" aria-label="Courses">
                {stats.courses.map((c) => (
                  <li key={c.language}>
                    <span className="duo-course-name">
                      <span aria-hidden="true">
                        {FLAGS[c.language] ?? "🌐"}
                      </span>{" "}
                      {c.title}
                    </span>
                    <span className="duo-bar" aria-hidden="true">
                      <span
                        style={{ width: `${Math.max(3, (c.xp / top) * 100)}%` }}
                      />
                    </span>
                    <span className="duo-xp">{fmt(c.xp)} XP</span>
                  </li>
                ))}
              </ul>
            </>
          ) : failed ? (
            <p>A little practice every day, one lesson at a time.</p>
          ) : (
            <p className="duo-loading" role="status">
              Loading my Duolingo stats…
            </p>
          )}

          <a
            className="duolingo-link"
            href={PROFILE}
            target="_blank"
            rel="noreferrer"
          >
            See my progress on Duolingo
            <span aria-hidden="true"> ↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {stats && <p className="duo-live">Live from Duolingo</p>}
        </div>
      }
    />
  );
};

export default LanguagesCard;
