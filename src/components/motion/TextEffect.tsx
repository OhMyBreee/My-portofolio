"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useReveal } from "./useReveal";

/**
 * Motion Primitives-style text effect: words blur and rise in one after another.
 * The full sentence stays readable to screen readers through aria-label.
 */
export function TextEffect({
  text,
  as = "p",
  className,
  delay = 0,
  stagger = 0.06,
  inView = false,
  id,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  stagger?: number;
  inView?: boolean;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { shown, instant } = useReveal(ref);
  const Component = motion[as];
  const words = text.split(" ");
  const visible = !inView || shown;

  if (reduce) {
    const Static = as;
    return (
      <Static id={id} className={className}>
        {text}
      </Static>
    );
  }

  return (
    <Component
      ref={ref as never}
      id={id}
      className={className}
      aria-label={text}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: instant ? {} : { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block whitespace-pre"
          variants={{
            hidden: { opacity: 0, y: 12, filter: "blur(10px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.5, ease: [0.21, 0.6, 0.35, 1] },
            },
          }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Component>
  );
}
