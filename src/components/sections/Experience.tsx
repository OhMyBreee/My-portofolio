import Image from "next/image";
import { Section, Tags, TextLink } from "@/components/ui/primitives";
import { internships, mentoring, type ExperienceItem } from "@/content/experience";

function Item({ item }: { item: ExperienceItem }) {
  return (
    <li className="grid gap-6 border-t border-white/10 pt-6 first:border-t-0 first:pt-0 md:grid-cols-[1fr_auto]">
      <div>
        <h4 className="text-xl font-semibold text-white">{item.title}</h4>
        <p className="mt-1 text-neutral-300">
          {[item.organisation, item.period].filter(Boolean).join(" · ")}
        </p>
        <p className="mt-3 text-neutral-200">{item.summary}</p>
        {item.tools && (
          <div className="mt-4">
            <Tags items={item.tools} />
          </div>
        )}
        {item.link && (
          <TextLink href={item.link.href} className="mt-2">
            {item.link.label}
          </TextLink>
        )}
      </div>
      {item.image && (
        <Image
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          sizes="(min-width: 768px) 240px, 100vw"
          className="aspect-[4/3] w-full rounded-xl object-cover md:w-60"
        />
      )}
    </li>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {internships.length > 0 && (
        <>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-400">
            Internships
          </h3>
          <ul className="mt-6 flex flex-col gap-6">
            {internships.map((item) => (
              <Item key={item.title + item.organisation} item={item} />
            ))}
          </ul>
        </>
      )}
      <h3 className="mt-12 text-sm font-semibold uppercase tracking-wide text-neutral-400 first:mt-0">
        Mentoring and teaching
      </h3>
      <ul className="mt-6 flex flex-col gap-6">
        {mentoring.map((item) => (
          <Item key={item.title} item={item} />
        ))}
      </ul>
    </Section>
  );
}
