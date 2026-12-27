import Image from "next/image";
import { Dela_Gothic_One } from "next/font/google";
import { BlurFade } from "@/components/motion/BlurFade";
import { Container } from "@/components/ui/primitives";
import { hobbies, type Show } from "@/content/hobbies";
import { cn } from "@/lib/utils";

const display = Dela_Gothic_One({ weight: "400", subsets: ["latin"] });

function Panel({ show, large, sizes }: { show: Show; large?: boolean; sizes: string }) {
  return (
    <a
      href={show.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("manga-panel group relative block h-full overflow-hidden", large ? "min-h-[30rem]" : "aspect-[5/7]")}
    >
      <Image
        src={show.cover}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        lang="ja"
        className={cn(
          display.className,
          "manga-title-jp absolute right-0 top-0 whitespace-nowrap leading-none",
          large ? "px-3 py-4 text-3xl" : "hidden px-2 py-3 text-base sm:block"
        )}
      >
        {show.jp}
      </span>
      <span className="absolute bottom-0 left-0 max-w-[92%] border-r-4 border-t-4 border-black bg-white px-3 py-2 text-black">
        <span className={cn(display.className, "block leading-tight", large ? "text-2xl sm:text-3xl" : "text-base sm:text-lg")}>
          {show.title}
        </span>
        {show.note && <span className="mt-1 block leading-snug">{show.note}</span>}
      </span>
      <span className="sr-only"> (opens AniList in a new tab)</span>
    </a>
  );
}

/** Manga print: ink, white paper and halftone. No glass. */
export function Anime() {
  const { anime, films } = hobbies;
  return (
    <section id="anime" aria-labelledby="anime-heading" className="anime relative py-16 text-black">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 id="anime-heading" className={cn(display.className, "text-6xl leading-none sm:text-8xl")}>
            Anime
          </h2>
          <span aria-hidden="true" lang="ja" className={cn(display.className, "anime-jp text-5xl leading-none sm:text-7xl")}>
            アニメ
          </span>
        </div>

        <h3 className={cn(display.className, "mt-14 text-2xl")}>Series I love</h3>
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {anime.map((show, i) => (
            <BlurFade as="li" key={show.title} delay={i * 0.06} className={i === 0 ? "col-span-2 lg:row-span-2" : undefined}>
              <Panel
                show={show}
                large={i === 0}
                sizes={i === 0 ? "(min-width: 1024px) 490px, 100vw" : "(min-width: 1024px) 240px, 50vw"}
              />
            </BlurFade>
          ))}
        </ul>

        <h3 className={cn(display.className, "mt-16 text-2xl")}>Films I rewatch</h3>
        <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
          {films.map((film, i) => (
            <BlurFade as="li" key={film.title} delay={i * 0.06} className={i === 0 ? "col-span-2 md:col-span-1" : undefined}>
              <Panel show={film} sizes="(min-width: 768px) 325px, (min-width: 640px) 50vw, 100vw" />
            </BlurFade>
          ))}
        </ul>

        <p className="mt-8 text-neutral-700">Cover art belongs to its rights holders. Images from AniList.</p>
      </Container>
    </section>
  );
}
