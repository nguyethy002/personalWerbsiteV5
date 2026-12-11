// The Little Prince page's drawings: watercolor washes and small ink sketches.

const INK = "#2b3350";
const ink = {
  fill: "none",
  stroke: INK,
  strokeWidth: 2.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// Shared filters: one gives paint uneven edges and grain, one wobbles a line
export const PaintBox = () => (
  <svg className="pr-paintbox" width="0" height="0" aria-hidden="true">
    <defs>
      <filter
        id="pr-paint"
        colorInterpolationFilters="sRGB"
        x="-25%"
        y="-25%"
        width="150%"
        height="150%"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.014"
          numOctaves="5"
          seed="7"
          result="n"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="n"
          scale="46"
          xChannelSelector="R"
          yChannelSelector="G"
          result="p"
        />
        {/* paint pools in some places and thins in others */}
        <feColorMatrix
          in="n"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1.9 0 0.02"
          result="pool"
        />
        <feComposite in="p" in2="pool" operator="in" />
      </filter>
      <filter id="pr-pen" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.012"
          numOctaves="2"
          seed="3"
        />
        <feDisplacementMap in="SourceGraphic" scale="7" />
      </filter>
    </defs>
  </svg>
);

// The paint behind a photo
export const Wash = ({ colors }: { colors: [string, string] }) => (
  <svg className="pr-wash" viewBox="0 0 400 400" aria-hidden="true">
    <g filter="url(#pr-paint)">
      <ellipse
        cx="215"
        cy="190"
        rx="178"
        ry="168"
        fill={colors[0]}
        opacity="0.75"
      />
      <ellipse
        cx="170"
        cy="255"
        rx="150"
        ry="115"
        fill={colors[1]}
        opacity="0.6"
      />
      <circle cx="372" cy="60" r="12" fill={colors[0]} />
      <circle cx="28" cy="352" r="8" fill={colors[1]} />
    </g>
  </svg>
);

// Each sketch stands on the point (0, 0), growing up
const SKETCHES = {
  rose: (
    <>
      <path d="M0 2 C-3 -14 3 -26 0 -42" {...ink} stroke="#5f8a4c" />
      <path
        d="M0 -16 q14 -2 16 -14 q-14 1 -16 14Z"
        fill="#a9c98c"
        stroke="#5f8a4c"
        strokeWidth="1.6"
      />
      <path
        d="M0 -42 C-15 -44 -14 -62 -4 -64 C2 -68 14 -64 13 -54 C13 -46 8 -42 0 -42Z"
        fill="#e2566c"
        stroke={INK}
        strokeWidth="2"
      />
      <path d="M-6 -52 q6 6 10 -2 q-2 -8 -7 -4" {...ink} strokeWidth="1.8" />
    </>
  ),
  star: (
    <>
      <path
        d="M0 -62 L5 -48 L20 -47 L8 -38 L12 -24 L0 -32 L-12 -24 L-8 -38 L-20 -47 L-5 -48Z"
        fill="#ffd968"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M34 -74 v10 M29 -69 h10" {...ink} strokeWidth="1.8" />
    </>
  ),
  lamp: (
    <>
      <circle
        cy="-66"
        r="24"
        fill="#ffe9a3"
        opacity="0.8"
        filter="url(#pr-pen)"
      />
      <path d="M0 2 V-54 M-9 2 H9 M-5 -46 H5" {...ink} />
      <path
        d="M-7 -54 H7 L10 -73 H-10Z M-12 -73 L0 -82 L12 -73Z"
        fill="#ffd968"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </>
  ),
  grass: (
    <>
      <path
        d="M-30 4 q0 -14 -7 -20 M-22 3 q1 -16 3 -24 M-14 3 q4 -10 10 -14"
        {...ink}
        stroke="#6f9450"
      />
      <path
        d="M16 3 q-1 -16 -7 -26 M22 3 q2 -20 1 -32 M28 4 q3 -12 12 -19"
        {...ink}
        stroke="#6f9450"
      />
    </>
  ),
  volcano: (
    <>
      <path
        d="M-32 6 C-18 -4 -14 -22 -11 -34 H11 C14 -22 18 -4 32 6Z"
        fill="#e3b48c"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M-11 -34 q5 7 11 1 q6 6 11 -1"
        fill="#e2766a"
        stroke={INK}
        strokeWidth="1.8"
      />
      <path
        d="M-2 -42 q-8 -8 0 -15 q8 -8 1 -17"
        {...ink}
        strokeWidth="1.8"
        opacity="0.6"
      />
    </>
  ),
  hat: (
    <path
      d="M-50 5 C-40 1 -35 -1 -31 -9 C-25 -29 -14 -33 -3 -25 C5 -20 13 -22 19 -8 C23 0 36 0 50 4Z"
      fill="#d8a06a"
      stroke={INK}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  ),
};
export type Sketch = keyof typeof SKETCHES;

// A wobbly pen line around the photo, with one or two things growing on it
export const Rim = ({ grows }: { grows: [Sketch, number][] }) => (
  <svg className="pr-rim" viewBox="0 0 400 400" aria-hidden="true">
    <circle cx="200" cy="200" r="202" {...ink} filter="url(#pr-pen)" />
    {grows.map(([name, angle]) => (
      <g key={name} transform={`rotate(${angle} 200 200) translate(200 0)`}>
        {SKETCHES[name]}
      </g>
    ))}
  </svg>
);

// The way from one planet to the next, with the birds he travels by
export const Trail = ({ flip }: { flip: boolean }) => (
  <svg
    className={`pr-trail${flip ? " flip" : ""}`}
    viewBox="0 0 400 130"
    aria-hidden="true"
  >
    <path
      d="M60 6 C80 90 170 20 210 62 C248 102 320 60 345 124"
      {...ink}
      strokeWidth="2"
      strokeDasharray="1 9"
    />
    {[
      [224, 44, 1],
      [252, 30, 0.8],
      [264, 56, 0.7],
    ].map(([x, y, s]) => (
      <path
        key={x}
        d="M-13 -5 Q-6 -10 0 0 Q6 -10 13 -5"
        {...ink}
        strokeWidth="2"
        transform={`translate(${x} ${y}) scale(${s})`}
      />
    ))}
  </svg>
);

// One sketch on its own
export const LessonMark = ({ name }: { name: Sketch }) => (
  <svg className="pr-mark" viewBox="-56 -90 112 100" aria-hidden="true">
    {SKETCHES[name]}
  </svg>
);

// Two lines of sand and a star
export const Dunes = () => (
  <svg className="pr-dunes" viewBox="0 0 600 220" aria-hidden="true">
    <g filter="url(#pr-paint)">
      <path d="M20 190 C150 120 250 120 400 190 Z" fill="#f6dfae" />
      <path
        d="M220 200 C330 130 460 110 580 165 L580 200 Z"
        fill="#f2cf95"
        opacity="0.8"
      />
    </g>
    <path
      d="M20 188 C150 112 260 122 430 196 M256 138 C350 112 480 112 580 168"
      {...ink}
      filter="url(#pr-pen)"
    />
    <path
      d="M300 18 L306 35 L324 36 L310 47 L315 64 L300 54 L285 64 L290 47 L276 36 L294 35Z"
      fill="#ffd968"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);
