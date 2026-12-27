"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Shuttlecock } from "./Shuttlecock";

/** Distances in px, times in seconds. */
const GRAVITY = 620;
const MAX_FALL = 300;
const REACH = 95;
const HALF = 28;

type Status = "ready" | "playing" | "over";

/** Keep the shuttlecock in the air: click or tap close to it, or press Space. */
export function RallyGame() {
  const court = useRef<HTMLButtonElement>(null);
  const shuttle = useRef<SVGSVGElement>(null);
  const racket = useRef<SVGSVGElement>(null);
  const body = useRef({ x: 0, y: 0, vx: 0, vy: 0, angle: 0 });
  const hits = useRef(0);
  const [status, setStatus] = useState<Status>("ready");
  const [count, setCount] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    if (status !== "playing") return;
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      const box = court.current;
      const el = shuttle.current;
      if (!box || !el) return;
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      const b = body.current;
      // Each hit makes it fall a little faster.
      const pace = 1 + Math.min(hits.current, 30) * 0.03;
      b.vy = Math.min(b.vy + GRAVITY * pace * dt, MAX_FALL * pace);
      b.vx *= 1 - 0.6 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      const right = box.clientWidth - HALF;
      if (b.x < HALF || b.x > right) {
        b.x = Math.min(Math.max(b.x, HALF), right);
        b.vx = -b.vx * 0.7;
      }
      if (b.y < HALF) {
        b.y = HALF;
        b.vy = Math.abs(b.vy) * 0.3;
      }
      // The cork leads, so the shuttle turns towards the way it is flying.
      const target = Math.atan2(-b.vx, b.vy);
      const turn = Math.atan2(Math.sin(target - b.angle), Math.cos(target - b.angle));
      b.angle += turn * Math.min(1, 9 * dt);
      el.style.transform = `translate(${b.x}px, ${b.y}px) translate(-50%, -50%) rotate(${b.angle}rad)`;
      if (b.y > box.clientHeight - HALF) {
        setBest((value) => Math.max(value, hits.current));
        setStatus("over");
        return;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [status]);

  const swing = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    racket.current?.animate([{ rotate: "0deg" }, { rotate: "-38deg" }, { rotate: "0deg" }], { duration: 220 });
  };

  /** `from` is where the racket is; without it (keyboard) the hit is always clean. */
  const hit = (from?: { x: number; y: number }) => {
    const box = court.current;
    if (!box) return;
    const b = body.current;
    swing();
    if (status !== "playing") {
      Object.assign(b, { x: box.clientWidth / 2, y: box.clientHeight * 0.55, vx: 60, vy: -430, angle: Math.PI });
      hits.current = 0;
      setCount(0);
      setStatus("playing");
      return;
    }
    if (from ? Math.hypot(from.x - b.x, from.y - b.y) > REACH : b.y < box.clientHeight * 0.4) return;
    b.vy = -430;
    b.vx = from ? (b.x - from.x) * 5 : (box.clientWidth / 2 - b.x) * 0.8;
    hits.current += 1;
    setCount(hits.current);
  };

  const pointAt = (event: React.PointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  return (
    <div className="border-4 border-black bg-neutral-950 text-white">
      <div className="flex items-end justify-between gap-4 border-b-4 border-black bg-[#fff4e8] px-5 py-4 text-black sm:px-8">
        <h3 className="font-display text-3xl font-black uppercase leading-none font-stretch-[75%] sm:text-5xl">Keep the rally going</h3>
        <dl className="flex gap-6 text-right">
          {[
            ["Hits", count],
            ["Best", best],
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="font-display text-4xl font-black leading-none tabular-nums font-stretch-[75%] sm:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <button
        ref={court}
        type="button"
        aria-label={status === "playing" ? "Hit the shuttlecock" : "Serve and start a rally"}
        onPointerDown={(event) => event.button === 0 && hit(pointAt(event))}
        onPointerMove={(event) => {
          if (event.pointerType === "touch" || !racket.current) return;
          const { x, y } = pointAt(event);
          racket.current.style.opacity = "1";
          racket.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -26%)`;
        }}
        onPointerLeave={() => {
          if (racket.current) racket.current.style.opacity = "0";
        }}
        onKeyDown={(event) => {
          if (event.key !== " " && event.key !== "Enter") return;
          event.preventDefault();
          if (!event.repeat) hit();
        }}
        className="rally-court relative block h-[26rem] w-full touch-manipulation select-none overflow-hidden outline-offset-[-6px] pointer-fine:cursor-none"
      >
        <svg
          ref={shuttle}
          viewBox="0 0 80 96"
          aria-hidden="true"
          className={cn("absolute left-0 top-0 h-16 w-auto", status !== "playing" && "opacity-0")}
        >
          <Shuttlecock />
        </svg>
        <svg
          ref={racket}
          viewBox="0 0 60 140"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-36 w-auto origin-bottom opacity-0"
        >
          <g fill="none" stroke="#f97316" strokeWidth="4">
            <ellipse cx="30" cy="36" rx="25" ry="32" fill="rgb(255 244 232 / 0.08)" />
            <path d="M30 68V104" />
          </g>
          <path d="M12 16V56M21 8V64M30 5V67M39 8V64M48 16V56M8 24H52M5 36H55M8 48H52" stroke="#fff4e8" strokeOpacity="0.5" />
          <path d="M30 104V136" stroke="#fff4e8" strokeWidth="7" strokeLinecap="round" />
        </svg>
        {status !== "playing" && (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="font-display text-5xl font-black uppercase leading-none font-stretch-[75%] sm:text-7xl">
              {status === "ready" ? "Tap to serve" : `${count} ${count === 1 ? "hit" : "hits"}. Again?`}
            </span>
            <span className="max-w-[38ch] text-lg text-neutral-200">
              Click or tap close to the shuttlecock to keep it up, or use the space bar.
            </span>
          </span>
        )}
      </button>
      <p role="status" className="sr-only">
        {status === "over" ? `Rally over: ${count} hits. Best: ${best}.` : ""}
      </p>
    </div>
  );
}
