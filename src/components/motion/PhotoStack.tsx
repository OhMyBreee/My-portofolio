"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useReveal } from "./useReveal";

type Photo = { src: string; alt: string; caption: string; width: number; height: number };

const tilt = [-6, 4, -3, 7];

/** React Bits-style polaroid stack: photos fan out as they enter view and straighten on hover. */
export function PhotoStack({ photos }: { photos: Photo[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLUListElement>(null);
  const { shown } = useReveal(ref);
  return (
    <motion.ul
      ref={ref}
      className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-3 sm:gap-3"
      initial="hidden"
      animate={shown ? "visible" : "hidden"}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
    >
      {photos.map((photo, i) => (
        <motion.li
          key={photo.src}
          className="last:col-span-2 last:mx-auto last:w-1/2 sm:last:col-span-1 sm:last:w-auto"
          style={{ zIndex: photos.length - i }}
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 40, rotate: 0, scale: 0.9 },
            visible: {
              opacity: 1,
              y: 0,
              rotate: reduce ? 0 : tilt[i % tilt.length],
              scale: 1,
              transition: { type: "spring", stiffness: 160, damping: 16 },
            },
          }}
          whileHover={reduce ? undefined : { rotate: 0, y: -12, scale: 1.06, zIndex: 20 }}
        >
          <figure className="rounded-lg bg-neutral-100 p-2 pb-3 shadow-[0_20px_40px_rgb(0_0_0/0.5)]">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 640px) 200px, 45vw"
              className="aspect-square w-full rounded-md object-cover"
            />
            <figcaption className="mt-2 px-1 text-center text-base leading-snug text-neutral-800">
              {photo.caption}
            </figcaption>
          </figure>
        </motion.li>
      ))}
    </motion.ul>
  );
}
