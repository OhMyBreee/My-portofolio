"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { GearGroup } from "@/content/hobbies";
import { cn } from "@/lib/utils";
import { LiquidGlass } from "./LiquidGlass";

/** Everything Bryan has tried, one kind at a time, switched with a glass segmented control. */
export function GearShelf({ groups }: { groups: GearGroup[] }) {
  const [active, setActive] = useState(groups[0].label);
  const group = groups.find(({ label }) => label === active) ?? groups[0];

  return (
    <div>
      <LiquidGlass className="w-full sm:w-fit" radius={30} bezel={22} strength={40}>
        <div role="group" aria-label="Kind of gear" className="grid grid-cols-2 p-1.5 min-[480px]:flex">
          {groups.map(({ label, items }) => (
            <button
              key={label}
              type="button"
              aria-pressed={label === active}
              onClick={() => setActive(label)}
              className={cn(
                "relative min-h-12 flex-1 whitespace-nowrap rounded-full px-4 font-medium transition-[color,scale] active:scale-95 sm:px-6",
                label === active ? "text-neutral-950" : "text-white hover:text-orange-200"
              )}
            >
              {label === active && (
                <motion.span
                  layoutId="gear-thumb"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-orange-400 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_4px_16px_rgb(249_115_22/0.4)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">
                {label} <span className="tabular-nums">{items.length}</span>
              </span>
            </button>
          ))}
        </div>
      </LiquidGlass>

      <ul aria-label={group.label} className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 min-[480px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {group.items.map((item, i) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.03, type: "spring", stiffness: 320, damping: 26 } }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.12 } }}
              className="group"
            >
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#fff4e8]">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 150px, (min-width: 480px) 33vw, 50vw"
                    className="object-cover mix-blend-multiply transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-110"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-full items-center justify-center p-4 text-center font-display text-2xl font-extrabold leading-none text-neutral-950 font-stretch-[75%]"
                  >
                    {item.name}
                  </span>
                )}
              </div>
              <p className="mt-3 text-balance leading-snug text-white">{item.name}</p>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
