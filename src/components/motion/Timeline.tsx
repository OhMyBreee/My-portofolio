"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

/** Aceternity-style timeline: an orange beam fills the rail as you scroll past it. */
export function TimelineRail({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="relative pl-8 sm:pl-10">
      <div aria-hidden="true" className="absolute bottom-0 left-2 top-0 w-px bg-white/10 sm:left-3" />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-2 top-0 w-px origin-top bg-gradient-to-b from-orange-300 via-orange-500 to-orange-700 shadow-[0_0_12px_rgb(249_115_22/0.8)] sm:left-3"
        style={{ scaleY }}
      />
      {children}
    </div>
  );
}

/** The dot on the rail for one entry. Lights up as the entry enters view. */
export function TimelineDot() {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute -left-8 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-white/20 bg-neutral-950 sm:-left-10"
      initial={{ scale: 0.6, borderColor: "rgb(255 255 255 / 0.2)" }}
      whileInView={{ scale: 1, borderColor: "rgb(249 115 22 / 1)" }}
      viewport={{ once: true, margin: "0px 0px -30% 0px" }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
    </motion.span>
  );
}
