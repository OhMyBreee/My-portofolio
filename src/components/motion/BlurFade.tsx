"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useReveal } from "./useReveal";

/** Magic UI-style blur fade: content fades up out of a blur when it scrolls into view. */
export function BlurFade({
  children,
  className,
  delay = 0,
  y = 16,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "article";
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { shown, instant } = useReveal(ref);
  const Component = motion[as];
  return (
    <Component
      ref={ref as never}
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y, filter: "blur(8px)" }}
      animate={shown ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={
        instant
          ? { duration: 0.15 }
          : { duration: reduce ? 0.2 : 0.6, delay: reduce ? 0 : delay, ease: [0.21, 0.6, 0.35, 1] }
      }
    >
      {children}
    </Component>
  );
}
