"use client";

import { useEffect, useRef } from "react";
import { createNoise3D } from "simplex-noise";
import { cn } from "@/lib/utils";

type WaveCanvasProps = {
  className?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  waveOpacity?: number;
};

const DEFAULT_COLORS = ["#141414", "#FF6C00", "#333333", "#FFA500", "#6B2400"];

/**
 * Animated wave background drawn on a canvas that fills its positioned parent.
 * With prefers-reduced-motion it draws a single still frame.
 */
export function WaveCanvas({
  className,
  colors = DEFAULT_COLORS,
  waveWidth = 50,
  backgroundFill = "#0a0a0a",
  blur = 10,
  waveOpacity = 0.5,
}: WaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const noise = createNoise3D();
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let time = 0;
    let frame = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = canvas.width = parent?.clientWidth ?? window.innerWidth;
      height = canvas.height = parent?.clientHeight ?? window.innerHeight;
    };

    const draw = () => {
      ctx.globalAlpha = 1;
      ctx.fillStyle = backgroundFill;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = waveOpacity;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.lineWidth = waveWidth;
        ctx.strokeStyle = colors[i % colors.length];
        for (let x = 0; x < width; x += 5) {
          const y = noise(x / 800, 0.3 * i, time) * 100;
          ctx.lineTo(x, y + height * 0.5);
        }
        ctx.stroke();
      }
    };

    const loop = () => {
      time += 0.001;
      draw();
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      resize();
      if (motionQuery.matches) draw();
      else loop();
    };

    const onResize = () => {
      resize();
      if (motionQuery.matches) draw();
    };

    start();
    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", start);
    };
  }, [colors, waveWidth, backgroundFill, waveOpacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ filter: `blur(${blur}px)` }}
      className={cn("absolute inset-0 h-full w-full", className)}
    />
  );
}
