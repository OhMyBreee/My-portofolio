import { Section, Tags, TextLink } from "@/components/ui/primitives";
import { moreProjects } from "@/content/projects";

export function MoreProjects() {
  return (
    <Section id="more-projects" title="More projects">
      <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2">
        {moreProjects.map((project) => (
          <li key={project.title}>
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-2 text-neutral-300">{project.summary}</p>
            <div className="mt-4">
              <Tags items={project.tools} />
            </div>
            {project.link && (
              <TextLink href={project.link.href} className="mt-2">
                {project.link.label}
                <span className="sr-only">: {project.title}</span>
              </TextLink>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
