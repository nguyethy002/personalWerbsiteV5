// Original cover art for each record: drawn from what the song feels like,
// never the official artwork.

// "Người im lặng gặp người hay nói": the talkative one and the quiet one
// on a bench at dusk. One big bubble full of scribbles, one tiny "…".
const QuietTalkativeSleeve = () => (
  <svg viewBox="0 3 100 62" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="qt-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f7a8b8" />
        <stop offset="0.55" stopColor="#ffc9a8" />
        <stop offset="1" stopColor="#ffe3b8" />
      </linearGradient>
    </defs>
    <rect width="100" height="100" fill="url(#qt-sky)" />
    <circle cx="78" cy="58" r="14" fill="#fff1d6" opacity="0.85" />
    <path d="M0 74q25-6 50-2t50-3v31H0z" fill="#e88f8f" opacity="0.55" />
    <path d="M0 82q30-5 60-1t40-2v21H0z" fill="#c96f7d" opacity="0.6" />

    <g transform="translate(0 -12)">
    {/* bench */}
    <rect x="22" y="70" width="52" height="4" rx="2" fill="#7a4a3a" />
    <rect x="22" y="64" width="52" height="3" rx="1.5" fill="#8a5a46" />
    <path d="M27 74v8M69 74v8" stroke="#7a4a3a" strokeWidth="2.4" strokeLinecap="round" />

    {/* the talkative one, mid-story, arms up */}
    <path d="M30 70q0-11 8-11t8 11z" fill="#3f6b9a" />
    <path d="M32 62l-6-6M44 62l5-7" stroke="#3f6b9a" strokeWidth="3" strokeLinecap="round" />
    <circle cx="38" cy="53" r="6.5" fill="#ffd8bf" />
    <path d="M31.5 52q0-8 6.5-8t6.5 8q-3-3-6.5-3t-6.5 3z" fill="#2e1c15" />
    <path d="M36 55.5q2 2.4 4 0" stroke="#7a2e24" strokeWidth="1.2" fill="#7a2e24" />

    {/* the quiet one, hands in lap, blushing */}
    <path d="M52 70q0-10 7.5-10t7.5 10z" fill="#f0e6d6" />
    <circle cx="59.5" cy="54" r="6.5" fill="#ffd8bf" />
    <path d="M53 55q-1-10 6.5-10t6.5 10l-1 4q-1-7-5.5-8-4.5 1-5.5 8z" fill="#2e1c15" />
    <ellipse cx="56" cy="56.5" rx="1.6" ry="1" fill="#ff8f8f" opacity="0.8" />
    <ellipse cx="63" cy="56.5" rx="1.6" ry="1" fill="#ff8f8f" opacity="0.8" />
    <path d="M57.5 57.8q2 1 4 0" stroke="#7a2e24" strokeWidth="0.9" fill="none" strokeLinecap="round" />

    </g>
    <g transform="translate(0 -6)">
    {/* the big bubble, full of everything */}
    <path d="M8 10h44a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H40l-4 8-1-8H8a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6z" fill="#fffaf0" />
    <path d="M8 18q4-3 8 0t8 0t8 0" stroke="#e2463a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <path d="M36 17l1.4 3 3.2.4-2.4 2.2.7 3.2-2.9-1.6-2.9 1.6.7-3.2-2.4-2.2 3.2-.4z" fill="#f5b041" />
    <path d="M47 16c1.6-2 4.4-.6 3.6 1.6L48 21l-2.6-3.4c-.8-2.2 2-3.6 3.6-1.6" fill="#ef5f7d" />
    <path d="M8 27q5 3 10 0t10 0" stroke="#3f8fbf" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <circle cx="35" cy="28" r="2.4" fill="none" stroke="#5f9654" strokeWidth="1.4" />
    <path d="M41 26h9M41 30h6" stroke="#9a7ab8" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M8 35h14M26 35h6" stroke="#c9a46a" strokeWidth="1.6" strokeLinecap="round" />

    {/* the tiny bubble */}
    <path d="M66 32h14a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-9l-3 5-.5-5H66a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z" fill="#fffaf0" />
    <circle cx="68.5" cy="38" r="1.2" fill="#2e1c15" />
    <circle cx="73" cy="38" r="1.2" fill="#2e1c15" />
    <circle cx="77.5" cy="38" r="1.2" fill="#2e1c15" />
    </g>
  </svg>
);

// the record label: the same two bubbles, small enough to spin
const QuietTalkativeLabel = () => (
  <g>
    <circle cx="100" cy="100" r="36" fill="#ffc9a8" />
    <g transform="translate(-2 -12)">
    <path d="M70 84h30a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5h-9l-3 6-1-6H70a5 5 0 0 1-5-5V89a5 5 0 0 1 5-5z" fill="#fffaf0" />
    <path d="M71 92q3-2 6 0t6 0" stroke="#e2463a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <path d="M93 89.5c1.4-1.8 4-.5 3.2 1.4L94 94l-2.3-3c-.7-2 1.8-3.3 3.2-1.4" fill="#ef5f7d" />
    <path d="M71 99h9M84 99h8" stroke="#3f8fbf" strokeWidth="1.6" strokeLinecap="round" />
    </g>
    <path d="M110 110h14a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4h-9l-2.5 4-.5-4H110a4 4 0 0 1-4-4v-3a4 4 0 0 1 4-4z" fill="#fffaf0" />
    <circle cx="113" cy="115.5" r="1.1" fill="#2e1c15" />
    <circle cx="117" cy="115.5" r="1.1" fill="#2e1c15" />
    <circle cx="121" cy="115.5" r="1.1" fill="#2e1c15" />
  </g>
);

// "ghệ iu dấu của em ơi": two sweethearts sharing a scooter on a lavender
// night, hearts puffing out behind them instead of smoke.
const HEART = "M0 3.6C-6-.6-3.4-5 0-2.2 3.4-5 6-.6 0 3.6z";

const SweetheartSleeve = () => (
  <svg viewBox="0 3 100 62" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sh-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8f7cc0" />
        <stop offset="0.45" stopColor="#c9a9dc" />
        <stop offset="0.7" stopColor="#f7b7c8" />
      </linearGradient>
    </defs>
    <rect width="100" height="100" fill="url(#sh-sky)" />
    {/* a heart for a moon */}
    <path d={HEART} transform="translate(77 18) scale(2.3)" fill="#fff1d6" />
    <g fill="#fffaf0">
      <circle cx="14" cy="12" r="0.9" />
      <circle cx="33" cy="9" r="0.7" />
      <circle cx="51" cy="14" r="0.9" />
      <circle cx="93" cy="32" r="0.8" />
      <circle cx="23" cy="22" r="0.6" />
    </g>
    {/* rooftops and lit windows */}
    <path d="M0 58V42h10v-5h11v9h12v-7h9v10h25v-6h11v-6h10v7h12v16z" fill="#7a66a8" opacity="0.5" />
    <path d="M4 46h2M14 42h2M36 44h2M81 42h2M92 48h2" stroke="#ffe3a8" strokeWidth="2" />
    <rect y="57" width="100" height="43" fill="#5e4c86" />
    <path d="M4 61h12M26 61h12M48 61h12M70 61h12M92 61h8" stroke="#fffaf0" strokeWidth="0.9" opacity="0.5" />

    {/* heart exhaust */}
    <path d={HEART} transform="translate(27 49) scale(.6)" fill="#ef5f7d" />
    <path d={HEART} transform="translate(19 43) scale(.85)" fill="#ff8fab" />
    <path d={HEART} transform="translate(9 34) scale(1.1)" fill="#ffc2d1" />

    {/* scooter */}
    <path d="M34 50q0-8 8-8h16l3 8h5l-3-17h4l4 19-3 3H36z" fill="#fff1d6" />
    <path d="M38 41h20v2.4H38z" fill="#7a4a3a" />
    <path d="M60 33h8" stroke="#2e1c15" strokeWidth="2" strokeLinecap="round" />
    <circle cx="68" cy="37" r="1.8" fill="#ffd76a" />
    <circle cx="40" cy="54" r="5" fill="#2e1c15" />
    <circle cx="40" cy="54" r="2" fill="#e8dff2" />
    <circle cx="69" cy="54" r="5" fill="#2e1c15" />
    <circle cx="69" cy="54" r="2" fill="#e8dff2" />

    {/* the driver */}
    <path d="M52 41h6l3 9" stroke="#34507a" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M48 42q0-13 6-13t6 13z" fill="#3f6b9a" />
    <circle cx="55" cy="23.5" r="6" fill="#ffd8bf" />
    <path d="M48.6 23q0-8 6.6-8t6.4 7z" fill="#fffaf0" />
    <path d="M57 25.6q1.6 1.2 3 0" stroke="#7a2e24" strokeWidth="0.9" fill="none" strokeLinecap="round" />
    <path d="M55 33l7 1.5" stroke="#3f6b9a" strokeWidth="3" strokeLinecap="round" />

    {/* the sweetheart, holding on */}
    <path d="M42 41h6l2 9" stroke="#ffd8bf" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M37 26q-5 6-3 11l6-3z" fill="#2e1c15" />
    <path d="M37 42q0-12 6-12t6 12z" fill="#ef5f7d" />
    <circle cx="43" cy="25" r="6" fill="#ffd8bf" />
    <path d="M36.6 25q0-8.4 6.6-8.4t6.4 7z" fill="#ff8fab" />
    <ellipse cx="46.6" cy="27" rx="1.4" ry="0.9" fill="#ff8f8f" />
    <path d="M43.6 28.6q1.5 1 2.8 0" stroke="#7a2e24" strokeWidth="0.9" fill="none" strokeLinecap="round" />
    <path d="M43 34.5q5 3 10 2" stroke="#d94a69" strokeWidth="2.8" strokeLinecap="round" fill="none" />
  </svg>
);

// the record label: the heart moon and its little trail
const SweetheartLabel = () => (
  <g>
    <circle cx="100" cy="100" r="36" fill="#c9a9dc" />
    <path d={HEART} transform="translate(114 86) scale(2.4)" fill="#fff1d6" />
    <path d={HEART} transform="translate(88 113) scale(1.8)" fill="#ef5f7d" />
    <path d={HEART} transform="translate(78 95) scale(1.1)" fill="#ffc2d1" />
    <path d={HEART} transform="translate(110 119) scale(1)" fill="#ff8fab" />
  </g>
);

// "Simp Gái 808": he means to look down, but those eyes keep winning.
const BigEyesSleeve = () => (
  <svg viewBox="0 3 100 62" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="100" height="100" fill="#7fc4b8" />
    <circle cx="50" cy="30" r="46" fill="#a5dacd" />
    <circle cx="50" cy="30" r="33" fill="#c9ece2" />
    {/* her eyes, up in the sky */}
    {[30, 70].map((x) => (
      <g key={x} transform={`translate(${x} 24)`}>
        <path d="M-16 0Q0-15 16 0 0 13-16 0z" fill="#fffaf0" />
        <circle r="7.6" fill="#7a4a3a" />
        <circle r="4.4" fill="#2e1c15" />
        <path d={HEART} transform="translate(2.4 -2.4) scale(.55)" fill="#ff8fab" />
        <path d="M-16 0Q0-15 16 0M-15-3l-4-3M-10-7l-3-4M10-7l3-4M15-3l4-3" stroke="#2e1c15" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
    ))}
    {/* him, small, looking up with a flower */}
    <path d="M36 70q0-15 14-15t14 15z" fill="#ffd76a" />
    <circle cx="50" cy="49" r="7.5" fill="#ffd8bf" />
    <path d="M42.4 50q-1-9.5 7.6-9.5t7.6 9.5q-3-5-7.6-5t-7.6 5z" fill="#2e1c15" />
    <circle cx="47.5" cy="48" r="1" fill="#2e1c15" />
    <circle cx="52.5" cy="48" r="1" fill="#2e1c15" />
    <path d="M48 52.5q2 1.6 4 0" stroke="#7a2e24" strokeWidth="1" fill="none" strokeLinecap="round" />
    <path d="M61 64l7-10" stroke="#ffd76a" strokeWidth="4" strokeLinecap="round" />
    <path d="M69 53v-9" stroke="#3f7a4a" strokeWidth="1.4" />
    <circle cx="69" cy="42" r="3.4" fill="#ef5f7d" />
  </svg>
);

// the record label: one big eye with a heart in it
const BigEyesLabel = () => (
  <g>
    <circle cx="100" cy="100" r="36" fill="#7fc4b8" />
    <path d="M69 100q31-29 62 0-31 27-62 0z" fill="#fffaf0" stroke="#2e1c15" strokeWidth="2.5" />
    <circle cx="100" cy="100" r="13" fill="#7a4a3a" />
    <path d={HEART} transform="translate(108 92) scale(1.3)" fill="#ff8fab" />
  </g>
);

// "LOOP": two people on one endless ribbon. She has a little raincloud, and
// he won't let go of his end.
const RIBBON = "M50 34C38 14 12 14 12 34s26 20 38 0 38-20 38 0-26 20-38 0z";

const LoopSleeve = () => (
  <svg viewBox="0 3 100 62" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="lp-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3f5596" />
        <stop offset="0.4" stopColor="#6f8fd0" />
        <stop offset="0.68" stopColor="#ffb79c" />
      </linearGradient>
    </defs>
    <rect width="100" height="100" fill="url(#lp-sky)" />
    <g fill="#fffaf0">
      <circle cx="8" cy="12" r="0.9" />
      <circle cx="35" cy="9" r="0.7" />
      <circle cx="50" cy="15" r="0.9" />
      <circle cx="94" cy="20" r="0.8" />
      <circle cx="62" cy="9" r="0.6" />
    </g>
    <g transform="translate(0 13)">
      <path d={RIBBON} fill="none" stroke="#2f3f78" strokeWidth="9" opacity="0.35" transform="translate(0 2)" />
      <path d={RIBBON} fill="none" stroke="#ff9a76" strokeWidth="8" />
      <path d={RIBBON} fill="none" stroke="#fff1d6" strokeWidth="1.2" strokeDasharray="4 3.4" />
    </g>
    {/* him, holding his end of the thread */}
    <path d="M23 48q0-13 7-13t7 13z" fill="#fff1d6" />
    <circle cx="30" cy="29" r="6.2" fill="#ffd8bf" />
    <path d="M23.6 29q-.6-8.4 6.4-8.4t6.4 8.4q-3-4-6.4-4t-6.4 4z" fill="#2e1c15" />
    <path d="M28.6 32q1.6 1.2 3 0" stroke="#7a2e24" strokeWidth="0.9" fill="none" strokeLinecap="round" />
    <path d="M35 39l7 1" stroke="#fff1d6" strokeWidth="3" strokeLinecap="round" />
    <path d="M43 40q8 7 15 0" stroke="#e2463a" strokeWidth="1.2" fill="none" />
    <path d={HEART} transform="translate(50.5 43) scale(.8)" fill="#e2463a" />
    {/* her, under a cloud of her own */}
    <path d="M65 30h12v13H65z" fill="#5a3226" />
    <path d="M64 48q0-13 7-13t7 13z" fill="#8fc7e8" />
    <path d="M66 39l-7 1" stroke="#8fc7e8" strokeWidth="3" strokeLinecap="round" />
    <circle cx="71" cy="29" r="6.2" fill="#ffd8bf" />
    <path d="M64.6 30q-.6-9.4 6.4-9.4t6.4 9.4q-3-5-6.4-5t-6.4 5z" fill="#5a3226" />
    <path d="M69.6 33q1.4-1.2 2.8 0" stroke="#7a2e24" strokeWidth="0.9" fill="none" strokeLinecap="round" />
    <path d="M64 15a4 4 0 0 1 0-8 6 6 0 0 1 11-1 4.6 4.6 0 0 1 3 9z" fill="#e6ecfa" />
    <path d="M65 17l-1 3M71 17l-1 2.4M77 17l-1 3" stroke="#cfe0f5" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

// the record label: the endless ribbon with a heart where it crosses
const LoopLabel = () => (
  <g>
    <circle cx="100" cy="100" r="36" fill="#6f8fd0" />
    <path d={RIBBON} transform="translate(65 76.2) scale(.7)" fill="none" stroke="#ff9a76" strokeWidth="9" />
    <path d={RIBBON} transform="translate(65 76.2) scale(.7)" fill="none" stroke="#fff1d6" strokeWidth="1.6" strokeDasharray="4 3.4" />
    <path d={HEART} transform="translate(100 82) scale(1.3)" fill="#e2463a" />
  </g>
);

// "Chỉ Một Đêm Nữa Thôi": on a rooftop under a huge moon, her hand on its way
// to his.
const OneMoreNightSleeve = () => (
  <svg viewBox="0 3 100 62" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="on-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a2358" />
        <stop offset="0.4" stopColor="#5a4a9a" />
        <stop offset="0.66" stopColor="#b583b8" />
      </linearGradient>
    </defs>
    <rect width="100" height="100" fill="url(#on-sky)" />
    <circle cx="50" cy="29" r="25" fill="#ffd98a" opacity="0.25" />
    <circle cx="50" cy="29" r="21" fill="#ffe9b8" />
    <circle cx="43" cy="18" r="3" fill="#f5d08a" />
    <circle cx="58" cy="15" r="2" fill="#f5d08a" />
    <circle cx="51" cy="24" r="1.6" fill="#f5d08a" />
    <g fill="#fffaf0">
      <circle cx="9" cy="13" r="0.9" />
      <circle cx="20" cy="22" r="0.7" />
      <circle cx="16" cy="36" r="0.8" />
      <circle cx="83" cy="12" r="0.9" />
      <circle cx="92" cy="26" r="0.7" />
      <circle cx="80" cy="34" r="0.8" />
    </g>
    <path d="M0 58V44h8v-6h10v10h8v10zM74 58V47h8v-9h9v6h9v14z" fill="#3a2f70" />
    <path d="M11 42h2M11 46h2M85 42h2M85 46h2M94 48h2" stroke="#ffd98a" strokeWidth="2" />
    <rect y="55" width="100" height="45" fill="#241d4a" />
    <rect y="53" width="100" height="3" fill="#6f5ca6" />
    {/* him */}
    <path d="M25 54q0-14 8-14t8 14z" fill="#e6ecfa" />
    <circle cx="33" cy="33" r="6.6" fill="#ffd8bf" />
    <path d="M26.2 33q-.7-9 6.8-9t6.8 9q-3-4.4-6.8-4.4T26.2 33z" fill="#2e1c15" />
    <ellipse cx="36.8" cy="35" rx="1.4" ry="0.9" fill="#ff8f8f" />
    <path d="M32 36.4q1.6 1.1 3.2 0" stroke="#7a2e24" strokeWidth="0.9" fill="none" strokeLinecap="round" />
    <path d="M39 46l5 6" stroke="#e6ecfa" strokeWidth="3.4" strokeLinecap="round" />
    <circle cx="45.6" cy="52.4" r="1.9" fill="#ffd8bf" />
    {/* her */}
    <path d="M60 33h14v14H60z" fill="#1f1626" />
    <path d="M59 54q0-14 8-14t8 14z" fill="#ef5f7d" />
    <circle cx="67" cy="33" r="6.6" fill="#ffd8bf" />
    <path d="M60.2 34q-.7-10 6.8-10t6.8 10q-3-5.4-6.8-5.4T60.2 34z" fill="#1f1626" />
    <ellipse cx="63.4" cy="35" rx="1.4" ry="0.9" fill="#ff8f8f" />
    <path d="M65 36.4q1.6 1.1 3.2 0" stroke="#7a2e24" strokeWidth="0.9" fill="none" strokeLinecap="round" />
    <path d="M61 46l-6 6" stroke="#ef5f7d" strokeWidth="3.4" strokeLinecap="round" />
    <circle cx="53" cy="52.4" r="1.9" fill="#ffd8bf" />
    <path d={HEART} transform="translate(49.5 43) scale(.9)" fill="#ef5f7d" />
  </svg>
);

// the record label: the moon, and one small heart next to it
const OneMoreNightLabel = () => (
  <g>
    <circle cx="100" cy="100" r="36" fill="#4b3f86" />
    <path d="M94 73a28 28 0 1 0 31 38 23 23 0 0 1-31-38z" fill="#ffe9b8" />
    <path d={HEART} transform="translate(116 90) scale(1.7)" fill="#ef5f7d" />
    <circle cx="106" cy="76" r="1.4" fill="#fffaf0" />
    <circle cx="128" cy="105" r="1.2" fill="#fffaf0" />
  </g>
);

// "TEAM TOMODACHI": four friends on a neon street, one light from above.
const CREW = [
  { x: 20, hair: "#f5d36a", top: "#ef5f7d" },
  { x: 80, hair: "#2e1c15", top: "#8f7cc0" },
  { x: 38, hair: "#ff8fab", top: "#fffaf0" },
  { x: 61, hair: "#1f1626", top: "#ffd23f" },
];

const TeamSleeve = () => (
  <svg viewBox="0 3 100 62" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="tt-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#12283f" />
        <stop offset="0.65" stopColor="#2b8c96" />
      </linearGradient>
    </defs>
    <rect width="100" height="100" fill="url(#tt-sky)" />
    {/* buildings and their signs */}
    <path d="M0 60V18h14v10h10v32zM76 60V24h9V12h15v48z" fill="#0d1d30" />
    <rect x="3" y="22" width="5" height="16" rx="1" fill="#ef5f7d" />
    <rect x="15" y="32" width="6" height="6" rx="1" fill="#ffd23f" />
    <rect x="91" y="16" width="5" height="18" rx="1" fill="#5fe0d6" />
    <rect x="79" y="28" width="7" height="5" rx="1" fill="#ff8fab" />
    {/* the light */}
    <path d="M54 0h14l11 62H43z" fill="#ffe9a8" opacity="0.4" />
    <rect y="58" width="100" height="42" fill="#0d1d30" />
    {CREW.map(({ x, hair, top }) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path d="M-9 60q0-18 9-18t9 18z" fill={top} />
        <circle cy="35" r="7" fill="#ffd8bf" />
        <path d="M-7.3 35q-.8-9.6 7.3-9.6T7.3 35q-3-4.6-7.3-4.6T-7.3 35z" fill={hair} />
        <circle cx="-2.6" cy="35.4" r="0.9" fill="#2e1c15" />
        <circle cx="2.6" cy="35.4" r="0.9" fill="#2e1c15" />
        <path d="M-2 38.2q2 2.2 4 0z" fill="#7a2e24" />
      </g>
    ))}
    {/* the one with the microphone */}
    <path d="M68 49l6-15" stroke="#ffd23f" strokeWidth="4" strokeLinecap="round" />
    <circle cx="74.5" cy="32" r="2.2" fill="#ffd8bf" />
    <path d="M74.5 31v-5" stroke="#3a333b" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="74.5" cy="23" r="3.2" fill="#e8e8ee" />
  </svg>
);

// the record label: a microphone and four little stars, one for each friend
const STAR = "M0-5 1.5-1.6 5-1.3 2.3 1 3.2 4.6 0 2.6-3.2 4.6-2.3 1-5-1.3-1.5-1.6z";
const TeamLabel = () => (
  <g>
    <circle cx="100" cy="100" r="36" fill="#2b8c96" />
    <path d="M100 108v17" stroke="#12283f" strokeWidth="7" strokeLinecap="round" />
    <circle cx="100" cy="82" r="10" fill="#e8e8ee" />
    <path d="M91 79h18M91 85h18M97 73v18M103 73v18" stroke="#9aa4b0" strokeWidth="1.2" />
    <path d={STAR} transform="translate(77 92)" fill="#ffd23f" />
    <path d={STAR} transform="translate(123 92)" fill="#ef5f7d" />
    <path d={STAR} transform="translate(82 113)" fill="#fffaf0" />
    <path d={STAR} transform="translate(118 113)" fill="#ff8fab" />
  </g>
);

export const ART: Partial<Record<string, { sleeve: () => JSX.Element; label: () => JSX.Element }>> = {
  "nguoi-im-lang": { sleeve: QuietTalkativeSleeve, label: QuietTalkativeLabel },
  "ghe-iu-dau": { sleeve: SweetheartSleeve, label: SweetheartLabel },
  "simp-gai-808": { sleeve: BigEyesSleeve, label: BigEyesLabel },
  loop: { sleeve: LoopSleeve, label: LoopLabel },
  "mot-dem-nua": { sleeve: OneMoreNightSleeve, label: OneMoreNightLabel },
  "team-tomodachi": { sleeve: TeamSleeve, label: TeamLabel },
};
