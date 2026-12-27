import Link from "next/link";
import { ArrowRight, ArrowUpRight, GraduationCap, Headphones } from "lucide-react";
import { BlurFade } from "@/components/motion/BlurFade";
import { Section } from "@/components/ui/primitives";
import { site } from "@/content/site";

export function About() {
  return (
    <Section id="about" kicker="06 — About" title="About">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5 text-lg text-neutral-200">
          {site.about.map((paragraph, i) => (
            <BlurFade key={paragraph} delay={i * 0.08}>
              <p>{paragraph}</p>
            </BlurFade>
          ))}
          <BlurFade delay={0.15}>
            <a
              href={site.links.design}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-orange-400/40 px-4 font-medium text-orange-300 transition-colors hover:bg-orange-500/10"
            >
              See my design portfolio
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </BlurFade>
          <BlurFade delay={0.2}>
            <Link
              href="/hobbies"
              prefetch={false}
              className="spotlight-card group relative mt-4 flex items-center gap-4 rounded-lg border border-white/10 bg-neutral-900/50 p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400 transition-transform duration-300 group-hover:rotate-[-10deg] group-hover:scale-110">
                <Headphones aria-hidden="true" className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-white">Outside work</span>
                <span className="block text-base text-neutral-300">
                  Badminton, IEMs, anime, Japanese music, games and cats.
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-orange-400 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </BlurFade>
        </div>

        <BlurFade delay={0.1}>
          <div className="spotlight-card relative rounded-lg border border-white/10 bg-neutral-900/50 p-6">
            <h3 className="flex items-center gap-2 font-semibold text-white">
              <GraduationCap aria-hidden="true" className="h-5 w-5 text-orange-400" />
              Education
            </h3>
            <ul className="mt-5 flex flex-col gap-6 border-l border-white/10 pl-5">
              {site.education.map((entry) => (
                <li key={entry.school} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.6rem] top-2 h-2.5 w-2.5 rounded-full border-2 border-orange-400 bg-neutral-950"
                  />
                  <p className="font-mono text-base text-orange-400">{entry.period}</p>
                  <p className="mt-1 text-white">{entry.school}</p>
                  {entry.detail && <p className="text-neutral-300">{entry.detail}</p>}
                </li>
              ))}
            </ul>
          </div>
        </BlurFade>
      </div>
    </Section>
  );
}
