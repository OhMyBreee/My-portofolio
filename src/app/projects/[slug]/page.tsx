import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PipelineExplorer } from "@/components/PipelineExplorer";
import { ProjectVisual } from "@/components/ProjectVisual";
import { BlurFade } from "@/components/motion/BlurFade";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { TextEffect } from "@/components/motion/TextEffect";
import { TiltCard } from "@/components/motion/TiltCard";
import { Container, Tags, TextLink } from "@/components/ui/primitives";
import { featuredProjects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <BlurFade as="section" className="grid gap-4 border-t border-white/10 py-10 md:grid-cols-[14rem_1fr] md:gap-10 md:py-14">
      <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-white font-stretch-[115%]">{title}</h2>
      <div className="min-w-0 space-y-6 text-lg leading-relaxed text-neutral-200 [&>:is(p,ul)]:max-w-[62ch]">{children}</div>
    </BlurFade>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-orange-400">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const index = featuredProjects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = featuredProjects[index];
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  return (
    <article className="pb-16 pt-28 sm:pb-24">
      <Container>
        <Link
          href="/#projects"
          className="inline-flex min-h-11 items-center text-neutral-300 hover:text-orange-300"
        >
          ← All projects
        </Link>
        <TextEffect
          as="h1"
          text={project.title}
          className="mt-6 max-w-[16ch] text-balance font-display text-[clamp(2.5rem,8vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-white font-stretch-[112%]"
        />
        <BlurFade delay={0.2}>
          <p className="mt-8 max-w-[48ch] text-xl leading-relaxed text-neutral-100 sm:text-2xl sm:leading-relaxed">{project.summary}</p>
          {project.stat && (
            <p className="mt-6 flex items-baseline gap-3">
              <NumberTicker
                value={project.stat.value}
                suffix={project.stat.suffix}
                className="bg-gradient-to-b from-orange-300 to-orange-600 bg-clip-text font-display text-7xl font-extrabold leading-none tracking-tight text-transparent font-stretch-[112%]"
              />
              <span className="text-lg text-neutral-200">{project.stat.label}</span>
            </p>
          )}
          <div className="mt-6">
            <Tags items={project.tools} />
          </div>
        </BlurFade>

        {project.visual.kind === "image" && (
          <BlurFade delay={0.3} className="mt-12 max-w-3xl">
            <TiltCard className="group rounded-lg" max={5}>
              <ProjectVisual visual={project.visual} sizes="(min-width: 768px) 768px, 100vw" />
              <span aria-hidden="true" className="border-beam" />
            </TiltCard>
          </BlurFade>
        )}

        <div className="mt-16">
        {project.problem && (
          <Block title="Problem">
            <p>{project.problem}</p>
          </Block>
        )}
        {project.role && (
          <Block title="My role">
            <List items={project.role} />
          </Block>
        )}
        {(project.visual.kind === "pipeline" || project.approach) && (
          <Block title="Approach">
            {project.visual.kind === "pipeline" && (
              <PipelineExplorer steps={project.visual.steps} label="Steps in the pipeline" />
            )}
            {project.approach && <List items={project.approach} />}
          </Block>
        )}
        {project.result && (
          <Block title="Result">
            <p>{project.result}</p>
          </Block>
        )}
        {project.limitations && (
          <Block title="Limitations">
            <p>{project.limitations}</p>
          </Block>
        )}
        {project.credits && (
          <Block title="Credits">
            <ul className="space-y-2">
              {project.credits.map((credit) => (
                <li key={credit.text}>
                  {credit.href ? (
                    <a
                      href={credit.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-orange-400 underline underline-offset-4"
                    >
                      {credit.text}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    credit.text
                  )}
                </li>
              ))}
            </ul>
          </Block>
        )}
        <Block title="Links">
          <ul className="flex flex-wrap gap-x-6">
            {project.links.map((link) => (
              <li key={link.href}>
                <TextLink href={link.href}>{link.label}</TextLink>
              </li>
            ))}
          </ul>
        </Block>

        </div>

        <nav aria-label="Project navigation" className="border-t border-white/10 pt-10">
          <Link href={`/projects/${next.slug}`} className="group block">
            <span className="text-lg text-neutral-300">Next project</span>
            <span className="mt-2 flex items-baseline justify-between gap-6 font-display text-3xl font-extrabold leading-tight tracking-tight text-white transition-[color,font-stretch] duration-300 font-stretch-[100%] group-hover:text-orange-400 group-hover:font-stretch-[118%] group-focus-visible:font-stretch-[118%] sm:text-5xl">
              {next.title}
              <span aria-hidden="true" className="text-orange-400 transition-transform duration-300 group-hover:translate-x-2">→</span>
            </span>
          </Link>
          <Link href="/#projects" className="mt-10 inline-flex min-h-11 items-center text-neutral-300 hover:text-orange-300">
            ← Back to projects
          </Link>
        </nav>
      </Container>
    </article>
  );
}
