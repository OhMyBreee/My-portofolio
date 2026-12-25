import { Section, TextLink } from "@/components/ui/primitives";
import { site } from "@/content/site";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4 text-neutral-200">
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <TextLink href={site.links.design}>See my design portfolio</TextLink>
          <p className="text-neutral-300">{site.outsideWork}</p>
        </div>
        <div>
          <h3 className="font-semibold text-white">Education</h3>
          <ul className="mt-4 flex flex-col gap-4">
            {site.education.map((entry) => (
              <li key={entry.school}>
                <p className="text-white">{entry.school}</p>
                {entry.detail && <p className="text-neutral-300">{entry.detail}</p>}
                <p className="text-neutral-400">{entry.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
