/** The drawing of a shuttlecock, cork down, on an 80 x 96 canvas. */
export function Shuttlecock() {
  return (
    <>
      <g fill="#fff4e8" stroke="#0a0a0a" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M28 72 3 12 14 5 34 70Z" />
        <path d="M52 72 77 12 66 5 46 70Z" />
        <path d="M31 71 16 6 29 2 38 70Z" />
        <path d="M49 71 64 6 51 2 42 70Z" />
        <path d="M35 71 31 3 40 0 49 3 45 71Z" />
      </g>
      <path d="M17 42Q40 50 63 42M22 55Q40 62 58 55" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
      <path d="M26 72H54V80A14 14 0 0 1 26 80Z" fill="#fff4e8" stroke="#0a0a0a" strokeWidth="1.5" />
      <path d="M26 72H54V77H26Z" fill="#f97316" />
    </>
  );
}
