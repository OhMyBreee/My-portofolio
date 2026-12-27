import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { BlurFade } from "@/components/motion/BlurFade";
import { TimelineDot, TimelineRail } from "@/components/motion/Timeline";
import { Section, Tags, TextLink } from "@/components/ui/primitives";
import { internships, mentoring, type ExperienceItem } from "@/content/experience";

function Item({ item }: { item: ExperienceItem }) {
  return (
    <li className="relative">
      <TimelineDot />
      <BlurFade>
        <div className="spotlight-card relative grid gap-6 rounded-lg border border-white/10 bg-neutral-900/50 p-5 sm:p-6 md:grid-cols-[1fr_auto]">
          <div>
            {item.period && <p className="font-mono text-base text-orange-400">{item.period}</p>}
            <h4 className="mt-1 text-xl font-semibold text-white">{item.title}</h4>
            {item.organisation && <p className="mt-1 text-neutral-300">{item.organisation}</p>}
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
                className="group mt-6 block max-w-md overflow-hidden rounded-lg border border-white/10 transition-colors hover:border-orange-400"
              >
                <span className="relative block aspect-video overflow-hidden">
                  <Image
                    src={item.video.thumbnail}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 448px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-neutral-950/30 transition-colors group-hover:bg-neutral-950/10">
                    <span className="play-ring relative flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-neutral-950 shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play aria-hidden="true" className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </span>
                </span>
                <span className="flex min-h-11 items-center justify-between gap-3 px-4 py-3 font-medium text-white group-hover:text-orange-300">
                  {item.video.title}
                  <span className="flex items-center gap-1 text-neutral-400">
                    YouTube
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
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
            <div className="group overflow-hidden rounded-lg md:w-64">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="(min-width: 768px) 256px, 100vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          )}
        </div>
      </BlurFade>
    </li>
  );
}

export function Experience() {
  return (
    <Section id="experience" kicker="02 — Experience" title="Experience">
      <TimelineRail>
        {internships.length > 0 && (
          <>
            <h3 className="font-mono text-base font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Internships
            </h3>
            <ul className="mt-6 flex flex-col gap-8">
              {internships.map((item) => (
                <Item key={item.title + item.organisation} item={item} />
              ))}
            </ul>
          </>
        )}
        <h3 className="mt-14 font-mono text-base font-semibold uppercase tracking-[0.2em] text-neutral-400 first:mt-0">
          Mentoring and teaching
        </h3>
        <ul className="mt-6 flex flex-col gap-8">
          {mentoring.map((item) => (
            <Item key={item.title} item={item} />
          ))}
        </ul>
      </TimelineRail>
    </Section>
  );
}
