"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { LiquidGlass } from "./LiquidGlass";

const sections = [
  { id: "audio", label: "Audio" },
  { id: "anime", label: "Anime" },
  { id: "badminton", label: "Badminton" },
  { id: "slice-of-life", label: "Life" },
];

/** A floating glass tab bar that follows the reader through the page. */
export function SectionDock() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const passed = sections.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight / 2
      );
      setActive(passed.at(-1)?.id ?? null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav aria-label="On this page" className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-2">
      <LiquidGlass className="glass-dock" radius={30} bezel={22} strength={46} frost={3}>
        <ul className="flex p-1.5">
          {sections.map(({ id, label }) => (
            <li key={id} className="relative">
              {active === id && (
                <motion.span
                  layoutId="dock-thumb"
                  aria-hidden="true"
                  className="glass-thumb absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "relative flex min-h-12 items-center rounded-full px-3 font-medium transition-[color,scale] active:scale-95 min-[400px]:px-4 sm:px-6",
                  active === id ? "text-orange-300" : "text-white hover:text-orange-200"
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </LiquidGlass>
    </nav>
  );
}
