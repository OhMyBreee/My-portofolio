"use client";

import { useEffect, useState } from "react";

/**
 * Decides when scroll-triggered content should appear.
 * It turns true when the element enters the viewport, when it is already
 * above the viewport (the visitor scrolled past before the page hydrated),
 * or when something inside it receives keyboard focus, so nothing focused
 * or scrolled past can stay invisible.
 */
export function useReveal<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [shown, setShown] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    if (el.getBoundingClientRect().bottom < 0) {
      setInstant(true);
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);

    const onFocus = () => {
      setInstant(true);
      setShown(true);
    };
    el.addEventListener("focusin", onFocus);

    // Fallback: a fast jump can carry an element from below the viewport to
    // above it between two frames, so the observer never sees it intersect.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (el.getBoundingClientRect().top < window.innerHeight) setShown(true);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref, shown]);

  return { shown, instant };
}
