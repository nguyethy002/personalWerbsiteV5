// Live Valorant stats for the About page's Gaming card, from the HenrikDev
// Valorant API (unofficial; needs a key, kept in Secret Manager as
// HENRIK_API_KEY). Firebase Hosting serves this at /api/valorant and its CDN
// caches the answer, so the API is asked about twice an hour.
import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";

const HENRIK_API_KEY = defineSecret("HENRIK_API_KEY");
const NAME = "Con le le";
const TAG = "bethy";
const REGION = "na";
const BASE = "https://api.henrikdev.xyz/valorant";
const TIERS = "https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04";
const who = `${encodeURIComponent(NAME)}/${encodeURIComponent(TAG)}`;

const get = async (path) => {
  const r = await fetch(`${BASE}${path}`, { headers: { Authorization: HENRIK_API_KEY.value() } });
  if (!r.ok) throw new Error(`HenrikDev answered ${r.status} for ${path}`);
  return (await r.json()).data;
};

const tier = (t) => (t && t.id ? { name: t.name, icon: `${TIERS}/${t.id}/smallicon.png` } : null);

export const valorant = onRequest(
  { region: "us-central1", memory: "128MiB", maxInstances: 2, secrets: [HENRIK_API_KEY] },
  async (req, res) => {
    try {
      const [mmr, matches] = await Promise.all([
        get(`/v3/mmr/${REGION}/pc/${who}`),
        get(`/v4/matches/${REGION}/pc/${who}?mode=competitive&size=5`),
      ]);

      const recent = (matches ?? []).map((m) => {
        const me = m.players?.find((p) => p.name === NAME && p.tag === TAG) ?? {};
        const team = m.teams?.find((t) => t.team_id === me.team_id) ?? {};
        const s = me.stats ?? {};
        return {
          map: m.metadata?.map?.name ?? "Unknown",
          agent: me.agent?.name ?? "Unknown",
          agentIcon: me.agent?.id ? `https://media.valorant-api.com/agents/${me.agent.id}/displayicon.png` : null,
          kills: s.kills ?? 0,
          deaths: s.deaths ?? 0,
          assists: s.assists ?? 0,
          won: !!team.won,
          score: team.rounds ? `${team.rounds.won}–${team.rounds.lost}` : "",
          startedAt: m.metadata?.started_at ?? null,
        };
      });

      const kills = recent.reduce((n, m) => n + m.kills, 0);
      const deaths = recent.reduce((n, m) => n + m.deaths, 0);

      res.set("Cache-Control", "public, max-age=600, s-maxage=1800");
      res.json({
        riotId: `${NAME}#${TAG}`,
        rank: { ...tier(mmr?.current?.tier), rr: mmr?.current?.rr ?? 0, lastChange: mmr?.current?.last_change ?? 0 },
        peak: { ...tier(mmr?.peak?.tier), season: mmr?.peak?.season?.short ?? null },
        recent,
        summary: {
          wins: recent.filter((m) => m.won).length,
          games: recent.length,
          kd: deaths ? Math.round((kills / deaths) * 100) / 100 : kills,
        },
        updatedAt: new Date().toISOString(),
      });
    } catch (e) {
      console.error("valorant stats failed:", e);
      res.set("Cache-Control", "public, max-age=60, s-maxage=120");
      res.status(502).json({ error: "Valorant stats are unavailable right now" });
    }
  }
);
