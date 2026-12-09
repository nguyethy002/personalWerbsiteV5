import { useEffect, useRef } from "react";

// The Kyoto page's background: an anime sky fixed behind the page. It goes
// from magic hour (top of the page) to starry twilight (bottom) as you scroll,
// with drifting sunlit clouds and Kyoto's hills.
// The photos sit on top of it, untouched.
const CLOUDS = [
  { top: 9, left: 58, w: 24, dur: 190, delay: -40 },
  { top: 34, left: -4, w: 18, dur: 230, delay: -120 },
];

const KyotoSky = () => {
  const ref = useRef<HTMLDivElement>(null);

  // --p: how far down the page you are, 0 to 1
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ref.current?.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="kyo-sky" aria-hidden="true">
      <div className="kyo-sky-day" />
      <div className="kyo-sky-night" />
      <div className="kyo-sun" />
      <div className="kyo-sky-stars" />
      {CLOUDS.map((c, i) => (
        <div
          key={i}
          className="kyo-cloud"
          style={{
            top: `${c.top}%`,
            left: `${c.left}%`,
            width: `${c.w}vw`,
            animationDuration: `${c.dur}s`,
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}
      <svg
        className="kyo-hills"
        viewBox="0 0 1200 220"
        preserveAspectRatio="xMidYMax slice"
      >
        <path
          className="kyo-hills-far"
          d="M0 120 C120 70 220 90 330 60 C450 28 560 92 680 70 C800 48 900 20 1010 58 C1090 84 1150 66 1200 74 L1200 220 L0 220 Z"
        />
        <path
          className="kyo-hills-near"
          d="M0 170 C140 130 260 150 390 128 C520 106 610 150 760 140 C900 130 1010 104 1200 132 L1200 220 L0 220 Z"
        />
        {/* Five-story pagoda on the near ridge */}
        <g className="kyo-pagoda">
          <g className="kyo-hills-near" transform="translate(905 30)">
            <rect x="18" y="0" width="2" height="16" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(0 ${16 + i * 18})`}>
                <path
                  d={`M${4 - i * 2} 6 L${34 + i * 2} 6 L${28 + i * 1.5} 0 L${10 - i * 1.5} 0 Z`}
                />
                <rect x={11 - i} y="6" width={16 + i * 2} height="12" />
              </g>
            ))}
          </g>
        </g>
        <g className="kyo-lights">
          {[120, 180, 260, 430, 470, 560, 640, 700, 820, 1040, 1100].map(
            (x, i) => (
              <circle key={x} cx={x} cy={186 + (i % 3) * 9} r="2" />
            ),
          )}
        </g>
      </svg>
    </div>
  );
};

export default KyotoSky;
