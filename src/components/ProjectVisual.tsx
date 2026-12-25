import Image from "next/image";
import type { ProjectVisual as Visual } from "@/content/projects";
import { cn } from "@/lib/utils";
import { AnimatedPipeline } from "@/components/motion/AnimatedPipeline";

export function ProjectVisual({
  visual,
  className,
  sizes = "(min-width: 768px) 400px, 100vw",
}: {
  visual: Visual;
  className?: string;
  sizes?: string;
}) {
  if (visual.kind === "image") {
    return (
      <div
        className={cn(
          "relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg",
          visual.light ? "bg-neutral-100" : "bg-neutral-900",
          className
        )}
      >
        <Image
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          sizes={sizes}
          className="h-1/2 w-auto object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={visual.label}
      className={cn(
        "relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgb(249_115_22/0.14),transparent_60%)] bg-neutral-900 p-6",
        className
      )}
    >
      <AnimatedPipeline steps={visual.steps} />
    </div>
  );
}
