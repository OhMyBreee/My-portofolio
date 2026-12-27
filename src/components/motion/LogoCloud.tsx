"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { IconType } from "react-icons";
import {
  SiAdobephotoshop,
  SiAdobepremierepro,
  SiArduino,
  SiC,
  SiCplusplus,
  SiFigma,
  SiFlask,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiOpenjdk,
  SiPhp,
  SiPython,
  SiPytorch,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";

type Logo = { name: string; Icon?: IconType };

/** Icons for the skill names in site.ts. Names without a brand icon show as text. */
const ICONS: Record<string, IconType> = {
  Python: SiPython,
  PyTorch: SiPytorch,
  TensorFlow: SiTensorflow,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  Flask: SiFlask,
  Laravel: SiLaravel,
  PHP: SiPhp,
  MySQL: SiMysql,
  Supabase: SiSupabase,
  C: SiC,
  "C++": SiCplusplus,
  Java: SiOpenjdk,
  Figma: SiFigma,
  Photoshop: SiAdobephotoshop,
  "Premiere Pro": SiAdobepremierepro,
  Arduino: SiArduino,
};

const SLOTS = 8;
const INTERVAL = 1400;

/**
 * Aceternity-style animated logo cloud: a grid of slots where one logo at a
 * time blurs out and the next unused logo blurs in. Decorative; the skills
 * are listed as text above it.
 */
export function LogoCloud({ names }: { names: string[] }) {
  const logos: Logo[] = names.map((name) => ({ name, Icon: ICONS[name] }));
  const reduce = useReducedMotion();
  const [state, setState] = useState(() => ({
    shown: logos.slice(0, SLOTS).map((_, i) => i),
    next: SLOTS % logos.length,
    tick: 0,
  }));
  const shown = state.shown;

  useEffect(() => {
    if (reduce || logos.length <= SLOTS) return;
    // Replace slots in a scattered order so the grid never changes in a straight line.
    const order = [0, 5, 2, 7, 4, 1, 6, 3];
    const id = setInterval(() => {
      setState(({ shown: current, next, tick }) => {
        let candidate = next;
        while (current.includes(candidate)) candidate = (candidate + 1) % logos.length;
        const updated = [...current];
        updated[order[tick % SLOTS]] = candidate;
        return { shown: updated, next: (candidate + 1) % logos.length, tick: tick + 1 };
      });
    }, INTERVAL);
    return () => clearInterval(id);
  }, [reduce, logos.length]);

  return (
    <div aria-hidden="true" className="logo-cloud relative mt-16">
      <p className="text-center font-mono text-base uppercase tracking-[0.2em] text-neutral-400">
        Tools I build with
      </p>
      <ul className="mt-6 grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-4">
        {shown.map((logoIndex, slot) => {
          const logo = logos[logoIndex];
          return (
            <li
              key={slot}
              className="relative flex h-28 items-center justify-center overflow-hidden border-b border-r border-white/10"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={logo.name}
                  className="flex flex-col items-center gap-2 text-neutral-300"
                  initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -24, filter: "blur(10px)" }}
                  transition={{ duration: 0.5, ease: [0.21, 0.6, 0.35, 1] }}
                >
                  {logo.Icon ? (
                    <logo.Icon className="h-9 w-9" />
                  ) : (
                    <span className="flex h-9 items-center text-2xl font-bold tracking-tight">{logo.name[0]}</span>
                  )}
                  <span className="text-base">{logo.name}</span>
                </motion.span>
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
