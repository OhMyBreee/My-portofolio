"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Show } from "@/content/hobbies";
import { cn } from "@/lib/utils";

/**
 * A manga panel printed in black ink. Colour bleeds in around the pointer, on keyboard focus, or,
 * on touch screens, when the panel reaches the middle of the screen.
 */
export function InkPanel({ show, large, sizes }: { show: Show; large?: boolean; sizes: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: hover)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => el.toggleAttribute("data-inked", entry.isIntersecting),
      { rootMargin: "-35% 0px -35% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--ix", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--iy", `${event.clientY - rect.top}px`);
  };

  return (
    <a
      ref={ref}
      href={show.href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerEnter={onMove}
      onPointerMove={onMove}
      className={cn("ink-panel relative block h-full overflow-hidden", large ? "min-h-[30rem]" : "aspect-[5/7]")}
    >
      <Image src={show.cover} alt="" fill sizes={sizes} className="object-cover contrast-125 grayscale" />
      <span aria-hidden="true" className="ink-dots absolute inset-0" />
      <Image src={show.cover} alt="" fill sizes={sizes} className="ink-colour object-cover" />
      <span
        aria-hidden="true"
        lang="ja"
        className={cn(
          "ink-jp absolute right-0 top-0 whitespace-nowrap font-black leading-none",
          large ? "px-3 py-4 text-3xl" : "hidden px-2 py-3 text-base sm:block"
        )}
      >
        {show.jp}
      </span>
      <span className="absolute bottom-0 left-0 max-w-[94%] border-r-4 border-t-4 border-black bg-[#fff4e8] px-3 py-2 text-black">
        <span
          className={cn(
            "block font-display font-black leading-[1.05] tracking-tight",
            large ? "text-2xl font-stretch-[120%] sm:text-4xl" : "text-lg font-stretch-[100%] sm:text-xl"
          )}
        >
          {show.title}
        </span>
        {show.note && <span className="mt-1 block leading-snug">{show.note}</span>}
      </span>
      <span className="sr-only"> (opens AniList in a new tab)</span>
    </a>
  );
}
