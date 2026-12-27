"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { PipelineStep } from "@/content/projects";
import { cn } from "@/lib/utils";

/** The project's pipeline as tabs: pick a step to read what happens in it. */
export function PipelineExplorer({ steps, label }: { steps: PipelineStep[]; label: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = steps.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid overflow-hidden rounded-lg border border-white/15 bg-neutral-900 md:grid-cols-2">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="flex flex-col border-b border-white/15 p-2 md:border-b-0 md:border-r"
      >
        {steps.map((step, i) => (
          <button
            key={step.label}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "relative flex min-h-14 items-center gap-4 rounded-lg px-4 text-left text-lg transition-colors",
              i === active ? "text-neutral-950" : "text-neutral-200 hover:text-white"
            )}
          >
            {i === active && (
              <motion.span
                layoutId={`${id}-thumb`}
                aria-hidden="true"
                className="absolute inset-0 rounded-lg bg-orange-500"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            )}
            <span aria-hidden="true" className="relative font-mono tabular-nums">
              {i + 1}
            </span>
            <span className="relative font-medium">{step.label}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="flex min-h-48 items-center p-6 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={active}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.16 }}
            className="text-xl leading-relaxed text-white"
          >
            {steps[active].detail}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
