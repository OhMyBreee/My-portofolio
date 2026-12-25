"use client";

import { Fragment } from "react";
import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useReveal } from "./useReveal";

/** Pipeline steps that light up one after another, joined by connectors with a travelling dot. */
export function AnimatedPipeline({ steps }: { steps: string[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { shown } = useReveal(ref);
  return (
    <motion.ol
      ref={ref}
      aria-hidden="true"
      className="flex w-full max-w-xs flex-col items-center"
      initial="hidden"
      animate={shown ? "visible" : "hidden"}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.18 } } }}
    >
      {steps.map((step, index) => (
        <Fragment key={step}>
          <motion.li
            className="w-full"
            variants={{
              hidden: reduce ? { opacity: 0 } : { opacity: 0, x: index % 2 ? 16 : -16, filter: "blur(6px)" },
              visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.45 } },
            }}
          >
            <span className="block w-full rounded-lg border border-white/15 bg-neutral-950/80 px-3 py-2 text-center text-neutral-100 shadow-[0_0_0_1px_rgb(249_115_22/0.0)] transition-shadow duration-300 hover:shadow-[0_0_20px_rgb(249_115_22/0.35)]">
              <span className="mr-2 font-mono text-orange-400">{String(index + 1).padStart(2, "0")}</span>
              {step}
            </span>
          </motion.li>
          {index < steps.length - 1 && (
            <motion.li
              className="flow-line my-1"
              style={{ animationDelay: `${index * 0.3}s` }}
              variants={{ hidden: { opacity: 0, scaleY: 0 }, visible: { opacity: 1, scaleY: 1 } }}
            />
          )}
        </Fragment>
      ))}
    </motion.ol>
  );
}
