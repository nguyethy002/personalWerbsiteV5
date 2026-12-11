import WindowCats from "./WindowCats";

// The window in the bookcase, with the two cats on the sill. The sky outside
// follows the visitor's clock.
const SKIES = {
  day: { sky: "#a9d8ec", hill: "#7fae6b", near: "#5c9150", light: "#fff3b8" },
  dusk: { sky: "#f2a978", hill: "#8c6a86", near: "#5b4a6b", light: "#ffe2a0" },
  night: { sky: "#3a4b86", hill: "#5468a0", near: "#6a7fb3", light: "#fdf3cf" },
};
const skyNow = () => {
  const h = new Date().getHours();
  if (h >= 7 && h < 17) return SKIES.day;
  if (h >= 17 && h < 19) return SKIES.dusk;
  return SKIES.night;
};

const CatWindow = () => {
  const { sky, hill, near, light } = skyNow();
  return (
    <div className="bk-window" aria-hidden="true">
      <svg viewBox="0 0 420 210">
        <rect x="14" y="10" width="392" height="190" fill={sky} />
        <circle cx="318" cy="46" r="20" fill={light} />
        {sky === SKIES.night.sky &&
          [
            [104, 56],
            [124, 34],
            [168, 34],
            [240, 58],
            [180, 104],
            [232, 112],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="1.8" fill={light} />
          ))}
        <path
          d="M14 150C80 112 150 124 220 146S350 128 406 112V200H14Z"
          fill={hill}
        />
        <path
          d="M14 178C90 150 170 178 250 168S370 160 406 174V200H14Z"
          fill={near}
        />
        <path
          d="M14 10H406V200H14ZM145 10V200M275 10V200M14 82H406"
          fill="none"
          stroke="#f8f1e2"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path d="M0 0H74C70 60 44 96 10 118L0 120Z" fill="#b5483a" />
        <path d="M420 0H346C350 60 376 96 410 118L420 120Z" fill="#b5483a" />
        <path
          d="M24 2C24 50 16 84 6 112M48 2C46 46 36 74 24 98M396 2C396 50 404 84 414 112M372 2C374 46 384 74 396 98"
          fill="none"
          stroke="#8f3428"
          strokeWidth="2.5"
        />
      </svg>
      <div className="bk-sill">
        <WindowCats />
      </div>
    </div>
  );
};

export default CatWindow;
