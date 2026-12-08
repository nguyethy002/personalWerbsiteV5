// Live League of Legends stats for the About page's Gaming card, from the
// official Riot Games API (key kept in Secret Manager as RIOT_API_KEY).
// Firebase Hosting serves this at /api/league and its CDN caches the answer.
import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";

const RIOT_API_KEY = defineSecret("RIOT_API_KEY");
const NAME = "Con le le";
const TAG = "bethy";
const PLATFORM = "https://na1.api.riotgames.com";
const REGIONAL = "https://americas.api.riotgames.com";
const CRESTS = "https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-mini-crests";
const QUEUES = {
  400: "Normal Draft", 420: "Ranked Solo/Duo", 430: "Normal Blind", 440: "Ranked Flex",
  450: "ARAM", 490: "Quickplay", 700: "Clash", 900: "URF", 1700: "Arena", 1900: "URF",
};

const riot = async (url) => {
  const r = await fetch(url, { headers: { "X-Riot-Token": RIOT_API_KEY.value() } });
  if (!r.ok) throw new Error(`Riot answered ${r.status} for ${url.split("?")[0].replace(/[^/]{40,}/, "<puuid>")}`);
  return r.json();
};

const title = (s) => s.charAt(0) + s.slice(1).toLowerCase();
const entry = (e) =>
  e && {
    tier: `${title(e.tier)}${["MASTER", "GRANDMASTER", "CHALLENGER"].includes(e.tier) ? "" : ` ${e.rank}`}`,
    lp: e.leaguePoints,
    wins: e.wins,
    losses: e.losses,
    crest: `${CRESTS}/${e.tier.toLowerCase()}.svg`,
  };

export const league = onRequest(
  { region: "us-central1", memory: "256MiB", maxInstances: 2, secrets: [RIOT_API_KEY] },
  async (req, res) => {
    try {
      // PUUIDs differ per API key, so look it up from the Riot ID each time.
      const { puuid } = await riot(`${REGIONAL}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(NAME)}/${encodeURIComponent(TAG)}`);
      const [summoner, entries, ids, versions] = await Promise.all([
        riot(`${PLATFORM}/lol/summoner/v4/summoners/by-puuid/${puuid}`),
        riot(`${PLATFORM}/lol/league/v4/entries/by-puuid/${puuid}`),
        riot(`${REGIONAL}/lol/match/v5/matches/by-puuid/${puuid}/ids?count=5`),
        fetch("https://ddragon.leagueoflegends.com/api/versions.json").then((r) => r.json()),
      ]);
      const cdn = `https://ddragon.leagueoflegends.com/cdn/${versions[0]}/img`;
      const matches = await Promise.all(ids.map((id) => riot(`${REGIONAL}/lol/match/v5/matches/${id}`)));

      const recent = matches.map(({ info }) => {
        const me = info.participants.find((p) => p.puuid === puuid) ?? {};
        return {
          champion: me.championName ?? "Unknown",
          championIcon: me.championName ? `${cdn}/champion/${me.championName}.png` : null,
          kills: me.kills ?? 0,
          deaths: me.deaths ?? 0,
          assists: me.assists ?? 0,
          cs: (me.totalMinionsKilled ?? 0) + (me.neutralMinionsKilled ?? 0),
          won: !!me.win,
          queue: QUEUES[info.queueId] ?? info.gameMode ?? "Game",
          minutes: Math.round((info.gameDuration ?? 0) / 60),
          endedAt: info.gameEndTimestamp ? new Date(info.gameEndTimestamp).toISOString() : null,
        };
      });

      const kills = recent.reduce((n, m) => n + m.kills + m.assists, 0);
      const deaths = recent.reduce((n, m) => n + m.deaths, 0);

      res.set("Cache-Control", "public, max-age=600, s-maxage=1800");
      res.json({
        riotId: `${NAME}#${TAG}`,
        level: summoner.summonerLevel,
        profileIcon: `${cdn}/profileicon/${summoner.profileIconId}.png`,
        solo: entry(entries.find((e) => e.queueType === "RANKED_SOLO_5x5")) ?? null,
        flex: entry(entries.find((e) => e.queueType === "RANKED_FLEX_SR")) ?? null,
        recent,
        summary: {
          wins: recent.filter((m) => m.won).length,
          games: recent.length,
          kda: deaths ? Math.round((kills / deaths) * 100) / 100 : kills,
        },
        updatedAt: new Date().toISOString(),
      });
    } catch (e) {
      console.error("league stats failed:", e.message);
      res.set("Cache-Control", "public, max-age=60, s-maxage=120");
      res.status(502).json({ error: "League stats are unavailable right now" });
    }
  }
);
