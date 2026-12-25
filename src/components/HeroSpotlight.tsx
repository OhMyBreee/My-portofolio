"use client";

import { useEffect, useRef } from "react";

/**
 * A grid that lights up in a soft circle under the pointer.
 * The circle is a CSS mask driven by --mx / --my, so nothing re-renders.
 * Only mouse and pen pointers drive it; touch screens see the static grid.
 */
export function HeroSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const section = layer?.parentElement;
    if (!layer || !section) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        layer.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        layer.style.setProperty("--my", `${event.clientY - rect.top}px`);
        layer.style.opacity = "1";
      });
    };
    const onLeave = () => {
      layer.style.opacity = "0";
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="hero-spotlight" />;
}
