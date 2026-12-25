"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useReveal } from "./useReveal";

/** Motion Primitives AnimatedGroup-style list: children pop in one after another. */
export function StaggerList({
  children,
  className,
  stagger = 0.05,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  label?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const { shown, instant } = useReveal(ref);
  return (
    <motion.ul
      ref={ref}
      aria-label={label}
      className={className}
      initial="hidden"
      animate={shown ? "visible" : "hidden"}
      variants={{ hidden: {}, visible: { transition: instant ? {} : { staggerChildren: stagger } } }}
    >
      {children}
    </motion.ul>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      className={className}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.92 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 320, damping: 22 } },
      }}
    >
      {children}
    </motion.li>
  );
}
