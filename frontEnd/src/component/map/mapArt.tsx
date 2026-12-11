// Hand-drawn style landmarks for the map menu. Each is a 64×64 drawing.
const INK = "#3b2a1a";
const s = { stroke: INK, strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const TeaHouse = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <ellipse cx="32" cy="56" rx="26" ry="4" fill="#000" opacity=".12" />
    <path className="map-steam" d="M44 14c-3-3 3-5 0-8" fill="none" {...s} strokeWidth={1.6} opacity=".6" />
    <rect x="41" y="14" width="6" height="10" fill="#9a3412" {...s} />
    <rect x="14" y="30" width="36" height="24" fill="#fff7e6" {...s} />
    <path d="M7 33 32 12l25 21Z" fill="#c2410c" {...s} />
    <rect x="28" y="40" width="9" height="14" fill="#15803d" {...s} />
    <rect x="17" y="36" width="8" height="8" fill="#fde68a" {...s} />
    <path d="M21 36v8M17 40h8" {...s} strokeWidth={1.2} />
  </svg>
);

export const Lighthouse = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path className="map-beam" d="M38 13 62 6v14Z M26 13 2 6v14Z" fill="#fde68a" opacity=".55" />
    <ellipse cx="32" cy="56" rx="20" ry="5" fill="#a8a29e" {...s} />
    <path d="M24 54 27 19h10l3 35Z" fill="#fff" {...s} />
    <path d="M26 42h12l1 8H25Z M27 27h10l.6 7H26.4Z" fill="#dc2626" />
    <path d="M24 54 27 19h10l3 35Z" fill="none" {...s} />
    <rect x="25" y="10" width="14" height="9" fill="#fde68a" {...s} />
    <path d="M23 10 32 3l9 7Z" fill="#b91c1c" {...s} />
    <rect x="30" y="46" width="5" height="8" fill="#15803d" {...s} strokeWidth={1.4} />
  </svg>
);

export const Workshop = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <ellipse cx="32" cy="56" rx="26" ry="4" fill="#000" opacity=".12" />
    <rect x="10" y="28" width="44" height="26" fill="#e7d3b0" {...s} />
    <path d="M10 28 20 16v12l10-12v12l10-12v12l10-12v12h4" fill="#64748b" {...s} />
    <g className="map-gear" style={{ transformOrigin: "32px 41px" }}>
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x="30" y="31" width="4" height="5" fill="#f59e0b" {...s} strokeWidth={1.4} transform={`rotate(${i * 45} 32 41)`} />
      ))}
      <circle cx="32" cy="41" r="7.5" fill="#f59e0b" {...s} />
      <circle cx="32" cy="41" r="2.5" fill="#fff7e6" {...s} strokeWidth={1.4} />
    </g>
  </svg>
);

export const PostOffice = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <ellipse cx="32" cy="56" rx="26" ry="4" fill="#000" opacity=".12" />
    <rect x="13" y="26" width="38" height="28" fill="#fef3c7" {...s} />
    <path d="M9 27 32 11l23 16Z" fill="#15803d" {...s} />
    <path d="M18 54V34M46 54V34" {...s} strokeWidth={1.4} />
    <g className="map-letter">
      <rect x="23" y="33" width="18" height="12" fill="#fff" {...s} />
      <path d="m23 33 9 7 9-7" fill="none" {...s} strokeWidth={1.6} />
      <circle cx="38" cy="36" r="1.6" fill="#dc2626" />
    </g>
  </svg>
);

export const Library = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <ellipse cx="32" cy="57" rx="26" ry="4" fill="#000" opacity=".12" />
    <rect x="11" y="9" width="42" height="46" rx="2" fill="#a86f42" {...s} />
    <rect x="16" y="14" width="32" height="15" fill="#54321a" {...s} strokeWidth={1.4} />
    <rect x="16" y="34" width="32" height="16" fill="#54321a" {...s} strokeWidth={1.4} />
    <path d="M18 17h4v12h-4Z" fill="#dc2626" {...s} strokeWidth={1.2} />
    <path d="M22 19h4v10h-4Z" fill="#fde68a" {...s} strokeWidth={1.2} />
    <path d="M26 16h5v13h-5Z" fill="#15803d" {...s} strokeWidth={1.2} />
    <path d="M39 29c-3 0-4-4-3.5-7l1-4 2.5 2 2.5-2 1 4c.5 3-.5 7-3.5 7Z" fill="#f59e0b" {...s} strokeWidth={1.2} />
    <path d="M19 38h5v12h-5Z" fill="#60a5fa" {...s} strokeWidth={1.2} />
    <path d="m26 39 4-1 3 12h-4Z" fill="#f87171" {...s} strokeWidth={1.2} />
    <path d="M36 46h10v4H36ZM37 42h8v4h-8Z" fill="#fff7e6" {...s} strokeWidth={1.2} />
  </svg>
);

export const Peak = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <ellipse cx="32" cy="56" rx="28" ry="4" fill="#000" opacity=".12" />
    <path d="M26 54 43 26l18 28Z" fill="#78716c" {...s} />
    <path d="M3 54 24 18l21 36Z" fill="#a8a29e" {...s} />
    <path d="M18 28.5 24 18l6 10.5-3-2-3 3-3-3Z" fill="#fff" {...s} strokeWidth={1.4} />
    <path d="M24 18V5" {...s} />
    <path className="map-flag" d="M24 5c4 1 7 0 11 2-4 2-7 1-11 2Z" fill="#dc2626" {...s} strokeWidth={1.4} />
  </svg>
);

export const PrintFactory = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <ellipse cx="32" cy="57" rx="24" ry="4" fill="#000" opacity=".12" />
    <rect x="11" y="10" width="42" height="45" rx="3" fill="#e5e7eb" {...s} />
    <rect x="17" y="16" width="30" height="31" fill="#1f2937" {...s} />
    <path d="M17 22h30" stroke="#9ca3af" strokeWidth="2" />
    <g className="map-nozzle">
      <rect x="28" y="19" width="8" height="6" fill="#f59e0b" {...s} strokeWidth={1.4} />
      <path d="M31 25h2l-1 2Z" fill="#f59e0b" />
    </g>
    <path d="M26 37l6-3 6 3-6 3Z" fill="#f87171" {...s} strokeWidth={1.2} />
    <path d="M26 37l6 3v6l-6-3Z" fill="#dc2626" {...s} strokeWidth={1.2} />
    <path d="M32 40l6-3v6l-6 3Z" fill="#b91c1c" {...s} strokeWidth={1.2} />
    <rect x="21" y="46" width="22" height="2" fill="#9ca3af" />
  </svg>
);

export const Cinema = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <ellipse cx="32" cy="57" rx="26" ry="4" fill="#000" opacity=".12" />
    <rect x="12" y="24" width="40" height="31" fill="#fde68a" {...s} />
    <rect x="9" y="14" width="46" height="11" rx="2" fill="#b91c1c" {...s} />
    {[15, 23, 31, 39, 47].map((x, i) => (
      <circle key={x} className="map-bulb" style={{ animationDelay: `${i * 0.2}s` }} cx={x + 2} cy="19.5" r="2" fill="#fef9c3" />
    ))}
    <rect x="19" y="30" width="26" height="17" rx="2" fill="#111827" {...s} />
    <path d="M29 34v9l8-4.5Z" fill="#ef4444" />
  </svg>
);

export const Tree = () => (
  <svg viewBox="0 0 24 30" aria-hidden="true">
    <rect x="10.5" y="18" width="3" height="10" fill="#92400e" />
    <circle cx="12" cy="13" r="9" fill="#4d7c0f" stroke={INK} strokeWidth="1.5" />
    <circle cx="9" cy="10" r="3" fill="#65a30d" />
  </svg>
);

export const Compass = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="44" fill="#fdf6e3" stroke={INK} strokeWidth="2" />
    <circle cx="50" cy="50" r="36" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="2 4" />
    <g className="map-needle" style={{ transformOrigin: "50px 50px" }}>
      <path d="M50 10 57 50 50 90 43 50Z" fill="#fff" stroke={INK} strokeWidth="1.5" />
      <path d="M50 10 57 50H43Z" fill="#c2410c" />
      <path d="M10 50 50 44 90 50 50 56Z" fill="#e7d3b0" stroke={INK} strokeWidth="1.5" />
    </g>
    <circle cx="50" cy="50" r="4" fill={INK} />
    <text x="50" y="7" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} dominantBaseline="hanging">
      N
    </text>
  </svg>
);

export const Boat = () => (
  <svg viewBox="0 0 60 44" aria-hidden="true">
    <path d="M30 4v28" stroke={INK} strokeWidth="2" />
    <path d="M31 6c10 6 13 14 13 22H31Z" fill="#fff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M29 10c-7 5-9 11-9 18h9Z" fill="#fde68a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M8 32h44l-6 9H14Z" fill="#9a3412" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
  </svg>
);
