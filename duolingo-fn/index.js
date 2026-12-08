// Live Duolingo stats for the About page's Languages card.
// Browsers can't read Duolingo directly (no CORS), so this fetches the public
// profile and returns just the numbers the card shows. Firebase Hosting serves
// it at /api/duolingo and its CDN caches the answer, so Duolingo is asked at
// most about twice an hour.
import { onRequest } from "firebase-functions/v2/https";

const USERNAME = "tea34999";
const PROFILE = `https://www.duolingo.com/2017-06-30/users?username=${USERNAME}`;

export const duolingo = onRequest({ region: "us-central1", memory: "256MiB", maxInstances: 2 }, async (req, res) => {
  try {
    const r = await fetch(PROFILE, { headers: { "User-Agent": "Mozilla/5.0 (personal website stats card)" } });
    if (!r.ok) throw new Error(`Duolingo answered ${r.status}`);
    const user = (await r.json()).users?.[0];
    if (!user) throw new Error("profile not found or private");

    const streak = user.streakData?.currentStreak?.length ?? user.streak ?? 0;
    const courses = (user.courses ?? [])
      .map((c) => ({ title: c.title, language: c.learningLanguage, xp: c.xp ?? 0 }))
      .sort((a, b) => b.xp - a.xp);

    res.set("Cache-Control", "public, max-age=600, s-maxage=1800");
    res.json({
      username: user.username,
      profile: `https://www.duolingo.com/profile/${USERNAME}`,
      streak,
      totalXp: user.totalXp ?? 0,
      courses,
      updatedAt: new Date().toISOString(),
    });
  } catch (e) {
    console.error("duolingo stats failed:", e);
    res.set("Cache-Control", "public, max-age=60, s-maxage=120");
    res.status(502).json({ error: "Duolingo stats are unavailable right now" });
  }
});
