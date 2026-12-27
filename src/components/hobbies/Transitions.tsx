/** Bands that blend one hobbies section into the next. Decorative; see docs/hobbies.md. */

/** Where the court's sidelines run, as percentages of the page width. */
export const COURT_LINES = [1.5, 4, 96, 98.5];

const GAP = 28;
const ROWS = 30;
const DOTS_HEIGHT = (ROWS * GAP) / 2;

/** Audio to Anime: blurred glass sharpens into halftone dots that grow into the white page. */
export function HalftoneTransition() {
  return (
    <div aria-hidden="true" className="to-anime relative" style={{ height: DOTS_HEIGHT }}>
      <svg className="absolute inset-0 h-full w-full">
        <defs>
          <pattern id="halftone-dots" width={GAP} height={DOTS_HEIGHT} patternUnits="userSpaceOnUse">
            {Array.from({ length: ROWS + 1 }, (_, row) => {
              const r = Math.pow(row / ROWS, 1.2) * (GAP / 2 + 2);
              const y = (row * GAP) / 2;
              // Every other row is shifted by half a gap, so its dot is split over the tile's edges.
              return (row % 2 ? [0, GAP] : [GAP / 2]).map((x) => <circle key={`${row}-${x}`} cx={x} cy={y} r={r.toFixed(2)} />);
            })}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#halftone-dots)" />
      </svg>
      <div className="to-anime-glass absolute inset-0" />
    </div>
  );
}

const LINES = 44;

/** Anime to Badminton: speed lines straighten into the court's sidelines. */
export function CourtTransition() {
  return (
    <div aria-hidden="true" className="to-badminton relative h-[28rem]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="speed-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0" stopColor="#000" stopOpacity="0" />
            <stop offset="0.15" stopColor="#000" />
            <stop offset="0.4" stopColor="#0b2f1f" />
            <stop offset="0.7" stopColor="#fff" />
          </linearGradient>
        </defs>
        {Array.from({ length: LINES }, (_, i) => {
          const top = (i / (LINES - 1)) * 100;
          const end = COURT_LINES[Math.floor((i / LINES) * COURT_LINES.length)];
          return (
            <path
              key={i}
              d={`M${top.toFixed(2)} 0C${top.toFixed(2)} 45 ${end} 45 ${end} 100`}
              fill="none"
              stroke="url(#speed-ink)"
              strokeWidth={1 + (i % 3)}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
    </div>
  );
}
