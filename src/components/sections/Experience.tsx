import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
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
        {item.video && (
          <a
            href={item.video.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 block max-w-md overflow-hidden rounded-lg border border-white/10 hover:border-orange-400"
          >
            <span className="relative block aspect-video">
              <Image
                src={item.video.thumbnail}
                alt=""
                fill
                sizes="(min-width: 768px) 448px, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-neutral-950/30">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-neutral-950 shadow-lg">
                  <Play aria-hidden="true" className="ml-0.5 h-6 w-6 fill-current" />
                </span>
              </span>
            </span>
            <span className="flex min-h-11 items-center justify-between gap-3 px-4 py-3 font-medium text-white group-hover:text-orange-300">
              {item.video.title}
              <span className="flex items-center gap-1 text-neutral-400">
                YouTube
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </span>
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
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
          className="aspect-[4/3] w-full rounded-lg object-cover md:w-60"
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
