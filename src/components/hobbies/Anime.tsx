import { BlurFade } from "@/components/motion/BlurFade";
import { Container } from "@/components/ui/primitives";
import { hobbies } from "@/content/hobbies";
import { InkPanel } from "./InkPanel";

const subheading = "font-display text-3xl font-black tracking-tight font-stretch-[120%]";

/** Manga print: black ink on cream paper. No glass. */
export function Anime() {
  const { anime, films } = hobbies;
  return (
    <section id="anime" aria-labelledby="anime-heading" className="anime relative py-16 text-black">
      <Container>
        <h2
          id="anime-heading"
          className="font-display text-[clamp(4rem,19vw,12.5rem)] font-black leading-[0.8] tracking-[-0.05em] font-stretch-[125%]"
        >
          Anime
        </h2>
        <p className="mt-8 max-w-[45ch] text-lg pointer-coarse:hidden">
          Printed in black ink. Move over a panel to bring back its colour.
        </p>

        <h3 className={`${subheading} mt-14`}>Series I love</h3>
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {anime.map((show, i) => (
            <BlurFade as="li" key={show.title} delay={i * 0.06} className={i === 0 ? "col-span-2 lg:row-span-2" : undefined}>
              <InkPanel
                show={show}
                large={i === 0}
                sizes={i === 0 ? "(min-width: 1024px) 490px, 100vw" : "(min-width: 1024px) 240px, 50vw"}
              />
            </BlurFade>
          ))}
        </ul>

        <h3 className={`${subheading} mt-20`}>Films I rewatch</h3>
        <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
          {films.map((film, i) => (
            <BlurFade as="li" key={film.title} delay={i * 0.06} className={i === 0 ? "col-span-2 md:col-span-1" : undefined}>
              <InkPanel show={film} sizes="(min-width: 768px) 325px, (min-width: 640px) 50vw, 100vw" />
            </BlurFade>
          ))}
        </ul>

        <p className="mt-8 text-neutral-800">Cover art belongs to its rights holders. Images from AniList.</p>
      </Container>
    </section>
  );
}
