import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectVisual } from "@/components/ProjectVisual";
import { BlurFade } from "@/components/motion/BlurFade";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { TiltCard } from "@/components/motion/TiltCard";
import { Section, Tags } from "@/components/ui/primitives";
import { featuredProjects } from "@/content/projects";

export function FeaturedProjects() {
  return (
    <Section id="projects" kicker="01 — Selected work" title="Featured projects">
      <ul className="flex flex-col gap-20 sm:gap-28">
        {featuredProjects.map((project, index) => (
          <li key={project.slug}>
            <article className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
              <BlurFade className={index % 2 ? "md:order-2" : undefined}>
                <TiltCard className="group rounded-lg">
                  <ProjectVisual visual={project.visual} />
                  <span aria-hidden="true" className="border-beam" />
                </TiltCard>
              </BlurFade>
              <div>
                <BlurFade delay={0.05}>
                  <p className="font-mono text-base text-neutral-400">
                    {String(index + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-balance font-display text-2xl font-bold leading-tight text-white font-stretch-[110%] sm:text-3xl">{project.title}</h3>
                  <p className="mt-3 text-neutral-300">{project.summary}</p>
                </BlurFade>
                {project.stat && (
                  <BlurFade delay={0.1}>
                    <p className="mt-5 flex items-baseline gap-3">
                      <NumberTicker
                        value={project.stat.value}
                        suffix={project.stat.suffix}
                        className="bg-gradient-to-b from-orange-300 to-orange-600 bg-clip-text text-5xl font-bold text-transparent"
                      />
                      <span className="text-neutral-300">{project.stat.label}</span>
                    </p>
                  </BlurFade>
                )}
                {project.proof && (
                  <BlurFade delay={0.15}>
                    <p className="mt-4 border-l-2 border-orange-500 pl-3 text-neutral-200">{project.proof}</p>
                  </BlurFade>
                )}
                <BlurFade delay={0.2}>
                  <div className="mt-5">
                    <Tags items={project.tools} />
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group/link mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-orange-400"
                  >
                    <span className="bg-gradient-to-r from-orange-400 to-orange-400 bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover/link:bg-[length:100%_1px]">
                      Read the case study
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    />
                    <span className="sr-only">: {project.title}</span>
                  </Link>
                </BlurFade>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
