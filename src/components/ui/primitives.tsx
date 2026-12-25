import Link from "next/link";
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
  intro,
  className,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("border-t border-white/10 py-16 sm:py-24", className)}
    >
      <Container>
        <h2 id={headingId} className="text-3xl font-semibold text-white sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-3 max-w-2xl text-neutral-300">{intro}</p>}
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}

const buttonBase =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 font-medium transition-colors";

export const buttonStyles = {
  primary: cn(buttonBase, "bg-orange-500 text-neutral-950 hover:bg-orange-400"),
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
          className="rounded-lg border border-white/10 px-2.5 py-1 text-sm text-neutral-300"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
