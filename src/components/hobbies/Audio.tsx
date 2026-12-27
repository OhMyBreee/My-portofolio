import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { BlurFade } from "@/components/motion/BlurFade";
import { Container } from "@/components/ui/primitives";
import { hobbies } from "@/content/hobbies";
import { cn } from "@/lib/utils";

/** Glassmorphism. Keep `.glass` panels out of BlurFade: a parent filter hides what is behind them. */
export function Audio() {
  const { audio } = hobbies;
  return (
    <section id="audio" aria-labelledby="audio-heading" className="audio relative isolate overflow-hidden pb-24 pt-32 sm:pt-44">
      <div aria-hidden="true" className="audio-glow absolute inset-0 -z-10">
        <span className="audio-blob left-[-10%] top-[8%] bg-blue-600" />
        <span className="audio-blob right-[-12%] top-[22%] bg-fuchsia-700 [animation-delay:-7s]" />
        <span className="audio-blob left-[15%] top-[55%] bg-violet-600 [animation-delay:-14s]" />
      </div>
      <Container>
        <h2 id="audio-heading" className="text-6xl font-extralight tracking-tight text-white sm:text-8xl">
          Audio
        </h2>

        <div className="glass mt-12 grid gap-6 rounded-[2rem] p-4 sm:p-6 md:grid-cols-2 md:gap-10">
          <Image
            src={audio.photo.src}
            alt={audio.photo.alt}
            width={1000}
            height={1000}
            sizes="(min-width: 768px) 440px, 100vw"
            className="aspect-square w-full rounded-[1.25rem] object-cover"
          />
          <div className="flex flex-col justify-center px-2 pb-4 md:p-0 md:pr-4">
            <p className="text-lg text-white">Now in my ears</p>
            <h3 className="mt-2 text-3xl font-medium tracking-tight text-white sm:text-4xl">{audio.model}</h3>
            <dl className="mt-8 space-y-5">
              {audio.setup.map((row) => (
                <div key={row.label}>
                  <dt className="text-blue-50">{row.label}</dt>
                  <dd className="text-lg text-white">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <h3 className="mt-24 text-3xl font-light tracking-tight text-white sm:text-4xl">Songs I test gear with</h3>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-6">
          {audio.songs.map((song, i) => (
            <BlurFade
              as="li"
              key={song.title}
              delay={(i % 3) * 0.08}
              className={cn(i === 0 && "col-span-2 sm:col-span-1", i < 2 ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "sm:max-lg:col-span-2")}
            >
              <a
                href={song.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group relative block aspect-square overflow-hidden rounded-3xl",
                  i === 4 && "sm:max-lg:aspect-[2/1]"
                )}
              >
                <Image
                  src={song.cover}
                  alt=""
                  fill
                  sizes={i < 2 ? "(min-width: 1024px) 480px, 50vw" : "(min-width: 1024px) 310px, 50vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="glass glass-dark absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-2xl px-3 py-2 sm:inset-x-3 sm:bottom-3 sm:px-4 sm:py-3">
                  <span className="min-w-0">
                    <span className="block font-medium leading-snug text-white">{song.title}</span>
                    <span className="block leading-snug text-blue-100">{song.artist}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="hidden h-5 w-5 shrink-0 text-white sm:block" />
                </span>
                <span className="sr-only"> (opens Apple Music in a new tab)</span>
              </a>
            </BlurFade>
          ))}
        </ul>

        <details className="glass group mt-16 rounded-3xl">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-6 py-4 text-xl text-white [&::-webkit-details-marker]:hidden">
            Gear I have tried
            <ChevronDown aria-hidden="true" className="h-6 w-6 shrink-0 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <div className="grid gap-8 px-6 pb-8 pt-2 md:grid-cols-[2fr_1fr]">
            {audio.tried.map((group, i) => (
              <div key={group.label}>
                <h4 className="text-lg font-medium text-white">{group.label}</h4>
                <ul className={cn("mt-3 gap-x-8 text-blue-50", i === 0 && "sm:columns-2")}>
                  {group.items.map((item) => (
                    <li key={item} className="break-inside-avoid border-b border-white/15 py-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>

        <p className="mt-8 text-blue-100">Album covers belong to their rights holders. Artwork from Apple Music.</p>
      </Container>
    </section>
  );
}
