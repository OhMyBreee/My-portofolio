import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/ProjectVisual";
import { BlurFade } from "@/components/motion/BlurFade";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { TextEffect } from "@/components/motion/TextEffect";
import { TiltCard } from "@/components/motion/TiltCard";
import { Container, Tags, TextLink } from "@/components/ui/primitives";
import { featuredProjects } from "@/content/projects";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <BlurFade as="section" className="mt-12">
      <h2 className="flex items-center gap-3 text-2xl font-semibold text-white">
        <span aria-hidden="true" className="h-px w-6 bg-orange-500" />
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-neutral-200">{children}</div>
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
      <Container className="max-w-3xl">
        <Link
          href="/#projects"
          className="inline-flex min-h-11 items-center text-neutral-300 hover:text-orange-300"
        >
          ← All projects
        </Link>
        <TextEffect
          as="h1"
          text={project.title}
          className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl"
        />
        <BlurFade delay={0.2}>
          <p className="mt-4 text-lg text-neutral-200">{project.summary}</p>
          {project.stat && (
            <p className="mt-6 flex items-baseline gap-3">
              <NumberTicker
                value={project.stat.value}
                suffix={project.stat.suffix}
                className="bg-gradient-to-b from-orange-300 to-orange-600 bg-clip-text text-5xl font-bold text-transparent"
              />
              <span className="text-neutral-300">{project.stat.label}</span>
            </p>
          )}
          <div className="mt-6">
            <Tags items={project.tools} />
          </div>
        </BlurFade>

        <BlurFade delay={0.3} className="mt-10">
          <TiltCard className="group rounded-lg" max={5}>
            <ProjectVisual visual={project.visual} sizes="(min-width: 768px) 720px, 100vw" />
            <span aria-hidden="true" className="border-beam" />
          </TiltCard>
        </BlurFade>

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
        {project.approach && (
          <Block title="Approach">
            <List items={project.approach} />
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

        <nav
          aria-label="Project navigation"
          className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 sm:flex-row sm:justify-between"
        >
          <Link
            href="/#projects"
            className="inline-flex min-h-11 items-center text-neutral-300 hover:text-orange-300"
          >
            ← Back to projects
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group inline-flex min-h-11 items-center gap-2 font-medium text-orange-400"
          >
            <span>Next: {next.title}</span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </nav>
      </Container>
    </article>
  );
}
