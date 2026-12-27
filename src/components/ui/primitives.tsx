import Link from "next/link";
import { BlurFade } from "@/components/motion/BlurFade";
import { HeadingBar } from "@/components/motion/HeadingBar";
import { TextEffect } from "@/components/motion/TextEffect";
import { cn } from "@/lib/utils";

/** One container width for the whole site. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-5xl px-4 sm:px-6", className)}>
      {children}
    </div>
  );
}

export function Section({
  id,
  title,
  kicker,
  intro,
  className,
  children,
}: {
  id: string;
  title: string;
  /** Small label above the heading, e.g. "01 — Work". */
  kicker?: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("relative border-t border-white/10 py-20 sm:py-28", className)}
    >
      <Container>
        {kicker && (
          <BlurFade>
            <p className="font-mono text-base uppercase tracking-[0.2em] text-orange-400">{kicker}</p>
          </BlurFade>
        )}
        <TextEffect
          as="h2"
          id={headingId}
          inView
          text={title}
          className="mt-2 font-display text-4xl font-bold tracking-tight text-white font-stretch-[115%] sm:text-5xl"
        />
        <HeadingBar />
        {intro && (
          <BlurFade delay={0.15}>
            <p className="mt-5 max-w-2xl text-lg text-neutral-300">{intro}</p>
          </BlurFade>
        )}
        <div className="mt-12">{children}</div>
      </Container>
    </section>
  );
}

const buttonBase =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 font-medium transition-colors";

export const buttonStyles = {
  primary: cn(buttonBase, "shine-button bg-orange-500 text-neutral-950 shadow-[0_0_24px_rgb(249_115_22/0.35)] hover:bg-orange-400"),
  secondary: cn(buttonBase, "border border-white/20 text-white hover:border-orange-400 hover:text-orange-300"),
};

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const classes = cn(
    "inline-flex min-h-11 items-center font-medium text-orange-400 underline-offset-4 hover:underline",
    className
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function Tags({ items, label = "Tools" }: { items: string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-neutral-300 transition-colors hover:border-orange-400/60 hover:text-orange-200"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
