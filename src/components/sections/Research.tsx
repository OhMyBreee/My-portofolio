import Link from "next/link";
import { Section, TextLink } from "@/components/ui/primitives";
import { ongoingResearch, research, showOngoingResearch } from "@/content/experience";

export function Research() {
  return (
    <Section id="research" title="Research">
      <ul className="flex flex-col gap-8">
        {research.map((paper) => (
          <li key={paper.title}>
            <h3 className="text-xl font-semibold text-white">{paper.title}</h3>
            <p className="mt-2 text-neutral-300">{paper.authors}</p>
            <p className="mt-1 text-neutral-200">{paper.status}</p>
            <div className="mt-2 flex flex-wrap gap-x-6">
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
          </li>
        ))}
        {showOngoingResearch && (
          <li>
            <h3 className="text-xl font-semibold text-white">Ongoing</h3>
            <p className="mt-2 text-neutral-200">{ongoingResearch}</p>
          </li>
        )}
      </ul>
    </Section>
  );
}
