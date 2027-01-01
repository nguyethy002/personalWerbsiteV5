// Songs I love. Each one is a record on the shelf.
// note: what the song means to me, in my own words.
// line: one short favorite line, two at most (never the whole lyrics).
//   \n starts the second line.
// take: optional recording of me singing it, from my singing booth.
// youtube: the id of the OFFICIAL video (from the artist's or label's channel),
//   played in an embed so the music stays on YouTube.

export type Song = {
  id: string;
  title: string;
  artist: string;
  lang: string;
  color: string; // sleeve color
  accent: string; // label color
  note?: string;
  line?: string;
  take?: string;
  youtube?: string;
};

export const SONGS: Song[] = [
  {
    id: "nguoi-im-lang",
    title: "Người im lặng gặp người hay nói",
    artist: "HIEUTHUHAI",
    lang: "vi",
    color: "#e8a5a0",
    accent: "#f5c469",
    line: "Cứ như lún sâu trong nụ cười em",
    youtube: "8sVtL0o-v7U",
  },
  {
    id: "ghe-iu-dau",
    title: "ghệ iu dấu của em ơi",
    artist: "tlinh (feat. 2pillz, wokeup)",
    lang: "vi",
    color: "#b9a7d6",
    accent: "#f7b7c8",
    line: "Em nhỏ nhắn và mi nhon, vẫn có ghệ khen ngon",
    youtube: "qeirSHIiErc",
  },
  {
    id: "simp-gai-808",
    title: "Simp Gái 808",
    artist: "Low G",
    lang: "vi",
    color: "#7fc4b8",
    accent: "#ffd76a",
    line: "Anh cố nhìn xuống dưới nhưng không hiểu sao cứ nhìn lên mắt em",
    youtube: "6aBnhxRvmok",
  },
  {
    id: "loop",
    title: "LOOP",
    artist: "Coldzy (feat. TO$KA, Left Hand)",
    lang: "vi",
    color: "#6f8fd0",
    accent: "#ff9a76",
    line: "I cannot let you go, why you u sầu? Babe, let me know",
    youtube: "NEoFGaixiC8",
  },
  {
    id: "mot-dem-nua",
    title: "Chỉ Một Đêm Nữa Thôi",
    artist: "RPT MCK (feat. tlinh)",
    lang: "vi",
    color: "#4b3f86",
    accent: "#ffd98a",
    line: "You make me feel safe, rằng mọi thứ sẽ okay khi ở trong vòng tay anh",
    youtube: "5WkwBKu1le0",
  },
  {
    id: "team-tomodachi",
    title: "TEAM TOMODACHI (KR Remix)",
    artist: "200, Koominjae, SIVAA, YOSI",
    lang: "ko",
    color: "#2b8c96",
    accent: "#ffd23f",
    line: "Bully, 싸가지 너네 다 짜침 다 나란히\nI'm talented to give a guarantee of God, my 하나님",
    youtube: "j4_gC_E_Yu4",
  },
];

// Official versions are found by search, so the link never goes stale.
export const listenUrl = (s: Song) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`${s.title} ${s.artist}`)}`;
