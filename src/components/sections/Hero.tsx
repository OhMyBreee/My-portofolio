import Image from "next/image";
import { WaveCanvas } from "@/components/ui/wavy-background";
import { Container, buttonStyles } from "@/components/ui/primitives";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16" aria-labelledby="hero-heading">
      <WaveCanvas />
      {/* Darkening layer keeps text over the waves readable. */}
      <div aria-hidden="true" className="absolute inset-0 bg-neutral-950/70" />
      <Container className="relative flex min-h-[calc(100svh-4rem)] flex-col-reverse items-center justify-center gap-10 py-16 md:flex-row md:justify-between">
        <div className="max-w-xl text-center md:text-left">
          <p className="text-lg font-medium text-orange-400">{site.name}</p>
          <h1
            id="hero-heading"
            className="mt-3 text-4xl font-semibold leading-tight text-white sm:text-5xl"
          >
            {site.headline}
          </h1>
          <p className="mt-5 text-lg text-neutral-200">{site.intro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="#projects" className={buttonStyles.primary}>
              See projects
            </a>
            <a href={site.cv} download className={buttonStyles.secondary}>
              Download CV
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/5] w-56 shrink-0 overflow-hidden rounded-lg bg-white sm:w-72">
          <Image
            src={site.photo.src}
            alt={site.photo.alt}
            fill
            priority
            sizes="(min-width: 640px) 288px, 224px"
            className="origin-[55%_100%] scale-125 object-cover object-[55%_50%]"
          />
        </div>
      </Container>
    </section>
  );
}
