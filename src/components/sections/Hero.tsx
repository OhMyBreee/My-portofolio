import Image from "next/image";
import { HeroSpotlight } from "@/components/HeroSpotlight";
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
        className="absolute left-1/2 top-[30%] -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-orange-600/25 blur-[110px] lg:left-auto lg:right-[6%] lg:top-[22%] lg:h-[36rem] lg:w-[36rem] lg:translate-x-0"
      />

      {/* Giant name. The cut-out photo stands in front of it. */}
      <p
        aria-hidden="true"
        className="hero-name pointer-events-none relative z-0 mt-10 select-none text-center font-black uppercase leading-[0.82] tracking-[-0.045em] text-[clamp(4.25rem,19vw,14rem)] lg:absolute lg:inset-x-0 lg:top-[16%] lg:mt-0"
      >
        <span className="hero-name-line block bg-gradient-to-b from-white to-white/55 bg-clip-text text-transparent">
          {first}
        </span>
        <span className="hero-name-line hero-name-outline block text-transparent">
          {rest.join(" ")}
        </span>
      </p>

      <div className="hero-figure relative z-10 mx-auto -mt-[9vw] aspect-[591/766] w-[66%] max-w-[22rem] sm:-mt-12 lg:absolute lg:bottom-0 lg:right-[5%] lg:mt-0 lg:h-[min(80svh,44rem)] lg:w-auto lg:max-w-none xl:right-[10%]">
        <Image
          src={site.photo.src}
          alt={site.photo.alt}
          fill
          priority
          sizes="(min-width: 1024px) 560px, (min-width: 640px) 352px, 66vw"
          className="object-contain object-bottom"
        />
      </div>

      {/* Darkens the lower part so the text stays readable over the name. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-3/5 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent lg:block"
      />

      <Container className="relative z-20 pb-16 pt-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pb-20">
        <div className="hero-copy mx-auto max-w-md text-center lg:mx-0 lg:text-left">
          <h1
            id="hero-heading"
            className="text-3xl font-semibold leading-tight text-white sm:text-4xl"
          >
            <span className="sr-only">{site.name}: </span>
            {site.headline}
          </h1>
          <p className="mt-4 text-lg text-neutral-200">{site.intro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#projects" className={buttonStyles.primary}>
              See projects
            </a>
            <a href={site.cv} download className={buttonStyles.secondary}>
              Download CV
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
