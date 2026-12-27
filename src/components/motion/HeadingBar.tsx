"use client";

import { motion } from "motion/react";

/** An orange bar under a section heading that draws in from the left. */
export function HeadingBar() {
  return (
    <motion.span
      aria-hidden="true"
      className="heading-bar mt-4 block h-0.5 w-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-300"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.21, 0.6, 0.35, 1] }}
    />
  );
}
