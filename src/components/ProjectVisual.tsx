import Image from "next/image";
import type { ProjectVisual as Visual } from "@/content/projects";
import { cn } from "@/lib/utils";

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
          "relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl",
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
          className="h-1/2 w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={visual.label}
      className={cn(
        "flex aspect-[4/3] items-center justify-center rounded-xl border border-white/10 bg-neutral-900 p-6",
        className
      )}
    >
      <ol className="flex w-full max-w-xs flex-col items-stretch gap-2" aria-hidden="true">
        {visual.steps.map((step, index) => (
          <li key={step} className="flex flex-col items-center gap-2">
            <span className="w-full rounded-lg border border-white/15 bg-neutral-950 px-3 py-2 text-center text-sm text-neutral-200">
              {step}
            </span>
            {index < visual.steps.length - 1 && (
              <span className="text-orange-400" aria-hidden="true">
                ↓
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
