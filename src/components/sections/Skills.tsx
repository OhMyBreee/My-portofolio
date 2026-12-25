import { Section } from "@/components/ui/primitives";
import { site } from "@/content/site";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {site.skills.map((group) => (
          <div key={group.name}>
            <dt className="font-semibold text-white">{group.name}</dt>
            <dd className="mt-1 text-neutral-300">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
