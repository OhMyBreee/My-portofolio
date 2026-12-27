"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { COURT_LINES } from "./Transitions";

/** Badminton to Slice of Life: a shuttlecock drifts down onto the paper as the page scrolls. */
export function ShuttleTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const left = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], ["78%", "58%", "66%", "56%"]);
  const top = useTransform(scrollYProgress, [0, 1], ["0%", "68%"]);
  const rotate = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [38, -16, 18, -6]);

  return (
    <div ref={ref} aria-hidden="true" className="to-life relative h-[34rem]">
      {COURT_LINES.map((x) => (
        <span key={x} className="court-line" style={{ left: `${x}%` }} />
      ))}
      <motion.svg
        viewBox="0 0 80 100"
        className="absolute h-28 w-auto motion-reduce:hidden sm:h-36"
        style={{ left, top, rotate }}
      >
        <g fill="#fff" stroke="#8a7a62" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M28 72 3 12 14 5 34 70Z" />
          <path d="M52 72 77 12 66 5 46 70Z" />
          <path d="M31 71 16 6 29 2 38 70Z" />
          <path d="M49 71 64 6 51 2 42 70Z" />
          <path d="M35 71 31 3 40 0 49 3 45 71Z" />
        </g>
        <path d="M17 42Q40 50 63 42M22 55Q40 62 58 55" fill="none" stroke="#8a7a62" strokeWidth="1.5" />
        <path d="M26 72H54V80A14 14 0 0 1 26 80Z" fill="#f3e3c3" stroke="#8a7a62" strokeWidth="1.5" />
        <path d="M26 72H54V77H26Z" fill="#c2412d" />
      </motion.svg>
    </div>
  );
}
