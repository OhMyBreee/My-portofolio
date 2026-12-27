import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/motion/BlurFade";
import { Section, Tags } from "@/components/ui/primitives";
import { moreProjects } from "@/content/projects";

export function MoreProjects() {
  return (
    <Section id="more-projects" kicker="05 — Archive" title="More projects">
      <ul className="grid gap-4 md:grid-cols-2">
        {moreProjects.map((project, i) => (
          <BlurFade as="li" key={project.title} delay={(i % 2) * 0.08}>
            <article className="spotlight-card group relative flex h-full flex-col rounded-lg border border-white/10 bg-neutral-900/50 p-6 transition-transform duration-300 hover:-translate-y-1">
              <h3 className="font-display text-xl font-bold text-white font-stretch-[110%]">{project.title}</h3>
              <p className="mt-2 flex-1 text-neutral-300">{project.summary}</p>
              <div className="mt-4">
                <Tags items={project.tools} />
              </div>
              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-1 font-medium text-orange-400 after:absolute after:inset-0 after:rounded-lg after:content-['']"
                >
                  {project.link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only">: {project.title} (opens in a new tab)</span>
                </a>
              )}
            </article>
          </BlurFade>
        ))}
      </ul>
    </Section>
  );
}
