"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Shuttlecock } from "./Shuttlecock";
import { COURT_LINES } from "./Transitions";

/** Badminton to Slice of Life: a shuttlecock drifts down out of the court as the page scrolls. */
export function ShuttleTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const left = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], ["72%", "54%", "64%", "56%"]);
  const top = useTransform(scrollYProgress, [0, 1], ["0%", "68%"]);
  const rotate = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [38, -16, 18, -6]);

  return (
    <div ref={ref} aria-hidden="true" className="to-life relative h-[34rem]">
      {COURT_LINES.map((x) => (
        <span key={x} className="court-line" style={{ left: `${x}%` }} />
      ))}
      <motion.svg
        viewBox="0 0 80 96"
        className="absolute h-28 w-auto motion-reduce:hidden sm:h-36"
        style={{ left, top, rotate }}
      >
        <Shuttlecock />
      </motion.svg>
    </div>
  );
}
