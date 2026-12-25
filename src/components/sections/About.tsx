import Image from "next/image";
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
          <div className="grid grid-cols-[2fr_1fr] gap-3 pt-2">
            {site.outsidePhotos.map((photo) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 768px) 320px, 66vw"
                className="h-40 w-full rounded-lg object-cover sm:h-48"
              />
            ))}
          </div>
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
