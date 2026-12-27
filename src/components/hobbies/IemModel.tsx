"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

/**
 * A stylised in-ear monitor built from stacked CSS layers (no WebGL).
 * The shell is 16 slices of the same outline at different depths, scaled
 * down towards the edges so it reads as rounded. Drag, or use the arrow keys,
 * to turn it; otherwise it slowly spins on its own.
 */
const SHELL = "path('M110 8C170 8 212 52 212 118C212 186 170 246 104 248C44 250 8 204 8 136C8 66 50 8 110 8Z')";
const SLICES = 16;
const DEPTH = 3; // px between slices

export function IemModel({ label }: { label: string }) {
  const reduce = useReducedMotion();
  const rotY = useMotionValue(-35);
  const rotX = useMotionValue(-12);
  const sy = useSpring(rotY, { stiffness: 120, damping: 20 });
  const sx = useSpring(rotX, { stiffness: 120, damping: 20 });
  const transform = useMotionTemplate`rotateX(${sx}deg) rotateY(${sy}deg)`;
  const drag = useRef<{ x: number; y: number } | null>(null);
  const idle = useRef(true);
  const resume = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [grabbing, setGrabbing] = useState(false);

  useAnimationFrame((_, delta) => {
    if (reduce || !idle.current) return;
    rotY.set(rotY.get() + delta * 0.02);
  });

  const clearResume = () => {
    if (resume.current) clearTimeout(resume.current);
  };
  useEffect(() => clearResume, []);

  const pause = () => {
    idle.current = false;
    clearResume();
    resume.current = setTimeout(() => (idle.current = true), 2500);
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY };
    idle.current = false;
    clearResume();
    setGrabbing(true);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    rotY.set(rotY.get() + (e.clientX - drag.current.x) * 0.6);
    rotX.set(Math.max(-60, Math.min(60, rotX.get() - (e.clientY - drag.current.y) * 0.4)));
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = () => {
    drag.current = null;
    setGrabbing(false);
    pause();
  };
  const onKey = (e: React.KeyboardEvent) => {
    const step = 15;
    if (e.key === "ArrowLeft") rotY.set(rotY.get() - step);
    else if (e.key === "ArrowRight") rotY.set(rotY.get() + step);
    else if (e.key === "ArrowUp") rotX.set(Math.min(60, rotX.get() + step));
    else if (e.key === "ArrowDown") rotX.set(Math.max(-60, rotX.get() - step));
    else return;
    e.preventDefault();
    pause();
  };

  const slices = Array.from({ length: SLICES }, (_, i) => {
    const t = (i / (SLICES - 1)) * 2 - 1; // -1 back … 1 front
    return { i, t, z: t * (SLICES / 2) * DEPTH, scale: 1 - 0.14 * t * t };
  });
  const front = slices[slices.length - 1];
  const back = slices[0];

  return (
    <div
      role="img"
      aria-label={`${label}. Stylised 3D model. Drag or use the arrow keys to rotate.`}
      tabIndex={0}
      onKeyDown={onKey}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      className={`relative mx-auto flex h-[380px] w-full max-w-[420px] touch-pan-y select-none items-center justify-center rounded-lg [perspective:900px] ${grabbing ? "cursor-grabbing" : "cursor-grab"}`}
    >
      <div aria-hidden="true" className="absolute bottom-10 h-6 w-48 rounded-[50%] bg-orange-500/30 blur-xl" />
      <motion.div
        aria-hidden="true"
        className="relative h-[256px] w-[220px] [transform-style:preserve-3d]"
        style={{ transform }}
      >
        {/* shell slices */}
        {slices.map(({ i, t, z, scale }) =>
          i === front.i ? null : (
            <div
              key={i}
              className="absolute inset-0"
              style={{
                clipPath: SHELL,
                transform: `translateZ(${z}px) scale(${scale})`,
                background: `linear-gradient(145deg, hsl(220 8% ${26 + t * 6}%), hsl(220 10% ${10 + t * 4}%))`,
              }}
            />
          )
        )}

        {/* faceplate: brushed metal, orange ring, model name */}
        <div
          className="iem-faceplate absolute inset-0"
          style={{ clipPath: SHELL, transform: `translateZ(${front.z}px) scale(${front.scale})` }}
        >
          <div className="absolute inset-[14%] rounded-[45%] border-2 border-orange-400/80 shadow-[0_0_24px_rgb(249_115_22/0.5)]" />
          <p className="absolute inset-x-0 top-[45%] text-center font-mono text-sm font-bold tracking-[0.25em] text-neutral-800">
            C3 · MK II
          </p>
        </div>

        {/* 2-pin socket on top */}
        {[0, 1, 2, 3].map((k) => (
          <div
            key={`pin-${k}`}
            className="absolute left-[118px] top-[-4px] h-4 w-9 rounded-sm bg-neutral-900 ring-1 ring-white/15"
            style={{ transform: `translateZ(${(k - 1.5) * 4}px)` }}
          />
        ))}

        {/* nozzle: a cylinder of discs coming out of the back */}
        {Array.from({ length: 12 }, (_, k) => (
          <div
            key={`nz-${k}`}
            className="absolute left-[70px] top-[120px] h-[46px] w-[46px] rounded-full"
            style={{
              transform: `translateZ(${back.z - 2 - k * 2.4}px)`,
              background: `radial-gradient(circle at 35% 35%, hsl(30 15% ${62 - k}%), hsl(30 10% ${30 - k}%))`,
            }}
          />
        ))}

        {/* ear tip: a soft dome of translucent discs */}
        {Array.from({ length: 10 }, (_, k) => {
          const d = 70 - Math.pow(k / 9, 2) * 46;
          return (
            <div
              key={`tip-${k}`}
              className="absolute rounded-full border border-white/10"
              style={{
                width: d,
                height: d,
                left: 93 - d / 2,
                top: 143 - d / 2,
                transform: `translateZ(${back.z - 30 - k * 2.6}px)`,
                background: "radial-gradient(circle at 40% 35%, rgb(255 255 255 / 0.35), rgb(160 170 185 / 0.25))",
              }}
            />
          );
        })}
      </motion.div>
      <p aria-hidden="true" className="pointer-events-none absolute bottom-0 text-base text-neutral-400">
        Drag to rotate · stylised, not to scale
      </p>
    </div>
  );
}
