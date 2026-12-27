import Image from "next/image";
import { HeroSpotlight } from "@/components/HeroSpotlight";
import { Magnetic } from "@/components/motion/Magnetic";
import { Parallax } from "@/components/motion/Parallax";
import { TextEffect } from "@/components/motion/TextEffect";
import { Container, buttonStyles } from "@/components/ui/primitives";
import { site } from "@/content/site";

export function Hero() {
  const [first, ...rest] = site.name.split(" ");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-16 lg:min-h-[max(100svh,44rem)]"
    >
      {/* Background: faint grid faded at the edges, a pointer spotlight and an orange glow. */}
      <div aria-hidden="true" className="hero-grid" />
      <HeroSpotlight />
      <div
        aria-hidden="true"
        className="hero-glow absolute left-1/2 top-[30%] -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-orange-600/25 blur-[110px] lg:left-auto lg:right-[6%] lg:top-[22%] lg:h-[36rem] lg:w-[36rem] lg:translate-x-0"
      />

      {/* Giant name. The cut-out photo stands in front of it; both drift at different speeds on scroll. */}
      <Parallax
        distance={140}
        className="pointer-events-none relative z-0 mt-10 select-none lg:absolute lg:inset-x-0 lg:top-[16%] lg:mt-0"
      >
        <p
          aria-hidden="true"
          className="hero-name text-center font-black uppercase leading-[0.82] tracking-[-0.045em] text-[clamp(4.25rem,19vw,14rem)]"
        >
          <span className="hero-name-line block bg-gradient-to-b from-white to-white/55 bg-clip-text text-transparent">
            {first}
          </span>
          <span className="hero-name-line hero-name-outline block text-transparent">
            {rest.join(" ")}
          </span>
        </p>
      </Parallax>

      <Parallax
        distance={50}
        className="relative z-10 mx-auto -mt-[9vw] aspect-[591/766] w-[66%] max-w-[22rem] sm:-mt-12 lg:absolute lg:bottom-0 lg:right-[5%] lg:mt-0 lg:h-[min(80svh,44rem)] lg:w-auto lg:max-w-none xl:right-[10%]"
      >
        <div className="hero-figure relative h-full w-full">
          <Image
            src={site.photo.src}
            alt={site.photo.alt}
            fill
            priority
            sizes="(min-width: 1024px) 560px, (min-width: 640px) 352px, 66vw"
            className="object-contain object-bottom"
          />
        </div>
      </Parallax>

      {/* Darkens the lower part so the text stays readable over the name. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-3/5 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent lg:block"
      />

      <Container className="relative z-20 pb-16 pt-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pb-20">
        <div className="mx-auto max-w-md text-center lg:mx-0 lg:text-left">
          {/* <p className="hero-copy font-mono text-base uppercase tracking-[0.2em]">
            <span className="shiny-text">{site.role}</span>
          </p> */}
          <TextEffect
            as="h1"
            id="hero-heading"
            text={site.headline}
            delay={0.35}
            stagger={0.05}
            className="mt-3 text-3xl font-semibold leading-tight shiny-text sm:text-4xl"
          />
          <p className="hero-copy mt-4 text-lg text-neutral-200">{site.intro}</p>
          <div className="hero-copy mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Magnetic>
              <a href="#projects" className={buttonStyles.primary}>
                See projects
              </a>
            </Magnetic>
            <Magnetic>
              <a href={site.cv} download className={buttonStyles.secondary}>
                Download CV
              </a>
            </Magnetic>
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="absolute bottom-6 left-1/2 z-20 hidden h-11 w-7 -translate-x-1/2 items-start justify-center rounded-full border border-white/25 pt-2 lg:flex"
      >
        <span aria-hidden="true" className="scroll-dot h-2 w-1 rounded-full bg-orange-400" />
      </a>
    </section>
  );
}
