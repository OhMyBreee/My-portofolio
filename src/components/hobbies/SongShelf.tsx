"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Song } from "@/content/hobbies";
import { cn } from "@/lib/utils";

/**
 * Album covers that open in YouTube Music. On wide screens the cover under the pointer unfolds; on
 * phones they swipe. The active cover also lights the room behind the shelf.
 */
export function SongShelf({ songs }: { songs: Song[] }) {
  const [active, setActive] = useState(0);

  const onScroll = (event: React.UIEvent<HTMLUListElement>) => {
    const list = event.currentTarget;
    const max = list.scrollWidth - list.clientWidth;
    if (max > 0) setActive(Math.round((list.scrollLeft / max) * (songs.length - 1)));
  };

  return (
    <div className="relative">
      <div aria-hidden="true" className="shelf-light absolute -inset-x-[20vw] -inset-y-40 -z-10">
        {songs.map((song, i) => (
          <Image
            key={song.cover}
            src={song.cover}
            alt=""
            fill
            sizes="128px"
            className={cn("object-cover transition-opacity duration-700", active === i ? "opacity-60" : "opacity-0")}
          />
        ))}
      </div>
      <ul
        onScroll={onScroll}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:h-[27rem] lg:overflow-visible lg:px-0"
      >
        {songs.map((song, i) => (
          <li
            key={song.title}
            data-active={active === i}
            className="shelf-item w-[78%] max-w-[22rem] shrink-0 snap-center lg:w-auto lg:max-w-none"
          >
            <a
              href={song.href}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={(event) => event.pointerType !== "touch" && setActive(i)}
              onFocus={() => setActive(i)}
              className="relative block aspect-square overflow-hidden rounded-[1.75rem] lg:aspect-auto lg:h-full"
            >
              <Image src={song.cover} alt="" fill sizes="(min-width: 1024px) 432px, 352px" className="object-cover" />
              <span className="shelf-caption glass glass-tint absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-[1.1rem] p-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-500 text-neutral-950">
                  <Play aria-hidden="true" className="ml-0.5 h-5 w-5 fill-current" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-lg font-semibold leading-snug text-white">{song.title}</span>
                  <span className="block truncate leading-snug text-orange-50">{song.artist}</span>
                </span>
              </span>
              <span className="sr-only"> (opens YouTube Music in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
