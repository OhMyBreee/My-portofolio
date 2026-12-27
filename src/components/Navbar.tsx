"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type NavLink = { href: string; label: string; prefetch?: boolean };

export function Navbar({ name, links }: { name: string; links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-white/10 bg-neutral-950/85 backdrop-blur-md"
          : "border-transparent bg-neutral-950/40 backdrop-blur-sm"
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6"
      >
        <Link href="/" className="group flex min-h-11 items-center gap-2 text-lg font-semibold text-white">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-sm font-bold text-neutral-950 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"
          >
            BS
          </span>
          {name}
        </Link>

        {/* Animate UI-style highlight: a pill slides under the hovered link */}
        <ul className="hidden gap-1 md:flex" onPointerLeave={() => setHovered(null)}>
          {links.map((link) => (
            <li key={link.href} className="relative">
              {hovered === link.href && (
                <motion.span
                  layoutId="nav-highlight"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-lg bg-white/10"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <Link
                href={link.href}
                prefetch={link.prefetch}
                onPointerEnter={() => setHovered(link.href)}
                onFocus={() => setHovered(link.href)}
                onBlur={() => setHovered(null)}
                className="relative flex min-h-11 items-center rounded-lg px-3 text-neutral-200 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          ref={menuButton}
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex"
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      <ul id="mobile-menu" hidden={!open} className="border-t border-white/10 px-4 pb-4 md:hidden">
        {open &&
          links.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.25 }}
            >
              <Link
                href={link.href}
                prefetch={link.prefetch}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-lg text-neutral-200 hover:text-orange-400"
              >
                {link.label}
              </Link>
            </motion.li>
          ))}
      </ul>
    </header>
  );
}
