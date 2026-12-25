import Link from "next/link";
import { BlurFade } from "@/components/motion/BlurFade";
import { Section, TextLink } from "@/components/ui/primitives";
import { ongoingResearch, research, showOngoingResearch } from "@/content/experience";

export function Research() {
  return (
    <Section id="research" kicker="03 — Research" title="Research">
      <ul className="flex flex-col gap-6">
        {research.map((paper) => (
          <BlurFade as="li" key={paper.title}>
            <article className="spotlight-card relative overflow-hidden rounded-lg border border-white/10 bg-neutral-900/50 p-6 sm:p-8">
              <p className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-3 py-1 text-orange-300">
                <span aria-hidden="true" className="live-dot h-2 w-2 rounded-full bg-orange-400" />
                <span>
                  <span className="shiny-text">{paper.status}</span>
                </span>
              </p>
              <h3 className="mt-4 text-xl font-semibold leading-snug text-white sm:text-2xl">{paper.title}</h3>
              <p className="mt-3 text-neutral-300">{paper.authors}</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                {paper.links.map((link) => (
                  <TextLink key={link.href} href={link.href}>
                    {link.label}
                  </TextLink>
                ))}
                {paper.projectSlug && (
                  <Link
                    href={`/projects/${paper.projectSlug}`}
                    className="inline-flex min-h-11 items-center font-medium text-orange-400 underline-offset-4 hover:underline"
                  >
                    Project case study
                  </Link>
                )}
              </div>
            </article>
          </BlurFade>
        ))}
        {showOngoingResearch && (
          <BlurFade as="li">
            <h3 className="text-xl font-semibold text-white">Ongoing</h3>
            <p className="mt-2 text-neutral-200">{ongoingResearch}</p>
          </BlurFade>
        )}
      </ul>
    </Section>
  );
}
