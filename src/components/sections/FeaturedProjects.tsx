import Link from "next/link";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Section, Tags } from "@/components/ui/primitives";
import { featuredProjects } from "@/content/projects";

export function FeaturedProjects() {
  return (
    <Section id="projects" title="Featured projects">
      <ul className="flex flex-col gap-16">
        {featuredProjects.map((project) => (
          <li key={project.slug}>
            <article className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
              <ProjectVisual visual={project.visual} />
              <div>
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-neutral-300">{project.summary}</p>
                {project.proof && (
                  <p className="mt-3 border-l-2 border-orange-500 pl-3 text-neutral-200">
                    {project.proof}
                  </p>
                )}
                <div className="mt-5">
                  <Tags items={project.tools} />
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-5 inline-flex min-h-11 items-center font-medium text-orange-400 underline-offset-4 hover:underline"
                >
                  Read the case study
                  <span className="sr-only">: {project.title}</span>
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
