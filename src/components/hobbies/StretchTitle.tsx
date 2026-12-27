"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const REACH = 260;

/** A heading whose letters widen and thicken near the pointer, using the font's own axes. */
export function StretchTitle({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...el.querySelectorAll<HTMLElement>("[data-letter]")];
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Read every position first, so the writes below cause only one layout.
        const boxes = letters.map((letter) => letter.getBoundingClientRect());
        letters.forEach((letter, i) => {
          const { left, width, top, height } = boxes[i];
          const distance = Math.hypot(event.clientX - left - width / 2, event.clientY - top - height / 2);
          letter.style.setProperty("--near", Math.max(0, 1 - distance / REACH).toFixed(3));
        });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <h1 ref={ref} aria-label={text} className={cn("whitespace-nowrap font-display", className)}>
      {[...text].map((letter, i) => (
        <span key={i} data-letter aria-hidden="true" className="stretch-letter whitespace-pre">
          {letter}
        </span>
      ))}
    </h1>
  );
}
