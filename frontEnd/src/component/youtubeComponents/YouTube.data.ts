import YouTubeAvatar from "../../assets/youtube-avatar.jpg";

// Videos shown on the YouTube page, newest first.
// To add one: copy a line and paste the ID from the video's URL (youtube.com/watch?v=<ID>).
export const CHANNEL = {
  name: "Thy Nguyen",
  handle: "@thynguyen9109",
  url: "https://www.youtube.com/@thynguyen9109",
  avatar: YouTubeAvatar,
};

export interface Video {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
}

export const VIDEOS: Video[] = [
  { id: "JPJ_xkgOm3c", title: "sinh nhat ba", date: "2026-06-21" },
  { id: "cWGVtY1mhWE", title: "G-DRAGON - 삐딱하게 (CROOKED)", date: "2026-02-21" },
  { id: "7rtlRE-LYmc", title: "Complicated - Avril Lavigne", date: "2026-02-07" },
  { id: "5qBvbomUivU", title: "Angel with a Shotgun (broken version)", date: "2025-06-22" },
  { id: "yY8D8TtQAcs", title: "Em ơi - Vũ Cát Tường (cover)", date: "2025-05-20" },
  { id: "OFfoFapZShc", title: "Yêu - Min (cover)", date: "2024-12-01" },
  { id: "vJiHnzkiRFw", title: "Ace 6k Valorant", date: "2023-09-04" },
  { id: "pQVpzKPhna0", title: "yeu duong osad (hát linh tinhhh)", date: "2020-12-07" },
  { id: "3F_gJT7kPiw", title: "Có chàng trai viết lên cây", date: "2020-04-30" },
  { id: "_zYEh-rE71I", title: "Young Dumb & Broke (guitar cover)", date: "2019-01-13" },
  { id: "jJu_wgj9UGs", title: "Always With Me (いつも何度でも) from Spirited Away — fingerstyle", date: "2019-01-07" },
  { id: "Fhc_wMkdJvc", title: "I Like U - Andree (cover)", date: "2016-10-30" },
];

// The video the big player at the top starts with.
// The player then continues through the rest of VIDEOS.
export const FEATURED_ID = "jJu_wgj9UGs";
