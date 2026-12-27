"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Size = { w: number; h: number };

/**
 * The map that bends light. Red pushes pixels sideways, green pushes them up or down, and mid grey
 * leaves them alone, so only the rim refracts, like the edge of a thick lens.
 */
function lensMap({ w, h }: Size, radius: number, bezel: number) {
  const r = Math.min(radius, w / 2, h / 2);
  const inner = Math.max(r - bezel / 2, 0);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#0f0"/><stop offset="1" stop-color="#000"/></linearGradient></defs><rect width="${w}" height="${h}" fill="#000"/><rect width="${w}" height="${h}" rx="${r}" fill="url(#x)"/><rect width="${w}" height="${h}" rx="${r}" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="${bezel / 2}" y="${bezel / 2}" width="${Math.max(w - bezel, 0)}" height="${Math.max(h - bezel, 0)}" rx="${inner}" fill="#808000" style="filter:blur(${bezel / 3}px)"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Only Chromium can use an SVG filter as a backdrop. Other browsers keep the frosted CSS version. */
function canRefract() {
  const nav = navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } };
  return Boolean(nav.userAgentData?.brands.some(({ brand }) => brand === "Chromium"));
}

/**
 * Glass modelled on Apple's Liquid Glass: it bends what is behind its rim, and a highlight on the
 * edge follows the pointer. Never put it inside a parent with `filter` or `opacity`.
 */
export function LiquidGlass({
  children,
  className,
  radius = 32,
  bezel = 28,
  strength = 70,
  frost = 5,
}: {
  children: React.ReactNode;
  className?: string;
  radius?: number;
  /** Width of the bending rim, in px. */
  bezel?: number;
  /** How far the rim bends what is behind it, in px. */
  strength?: number;
  /** Blur behind the glass, in px. */
  frost?: number;
}) {
  const id = `lens-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canRefract()) return;
    const observer = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--lx", `${event.clientX - rect.left}px`);
        el.style.setProperty("--ly", `${event.clientY - rect.top}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn("glass", className)}
      style={{ borderRadius: radius, ...(size && { backdropFilter: `url(#${id})` }) }}
    >
      {size && (
        <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
          <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feImage href={lensMap(size, radius, bezel)} x="0" y="0" width={size.w} height={size.h} result="map" />
            <feGaussianBlur in="SourceGraphic" stdDeviation={frost} result="frosted" />
            <feDisplacementMap in="frosted" in2="map" scale={strength} xChannelSelector="R" yChannelSelector="G" result="bent" />
            <feColorMatrix in="bent" type="saturate" values="1.5" />
          </filter>
        </svg>
      )}
      {children}
    </div>
  );
}
