import type { Metadata } from "next";
import Link from "next/link";
import { IemModel } from "@/components/hobbies/IemModel";
import { BlurFade } from "@/components/motion/BlurFade";
import { PhotoStack } from "@/components/motion/PhotoStack";
import { TextEffect } from "@/components/motion/TextEffect";
import { Container } from "@/components/ui/primitives";
import { hobbies } from "@/content/hobbies";

export const metadata: Metadata = {
  title: "Outside work",
  description: "Badminton, IEMs, anime, Japanese music, games and cats: what I do outside work.",
  alternates: { canonical: "/hobbies" },
};

/** Section heading in manga style: a big Japanese word behind an English title. */
function MangaHeading({ id, jp, title, kicker }: { id: string; jp: string; title: string; kicker: string }) {
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        lang="ja"
        className="manga-jp pointer-events-none absolute -top-10 left-0 select-none text-[6rem] font-black leading-none sm:-top-14 sm:text-[9rem]"
      >
        {jp}
      </span>
      <p className="relative font-mono text-base uppercase tracking-[0.2em] text-orange-400">{kicker}</p>
      <TextEffect
        as="h2"
        id={id}
        inView
        text={title}
        className="relative mt-2 text-4xl font-black uppercase italic tracking-tight text-white sm:text-6xl"
      />
    </div>
  );
}

const petals = Array.from({ length: 14 }, (_, i) => i);
const eqBars = Array.from({ length: 5 }, (_, i) => i);

export default function HobbiesPage() {
  const { audio, anime, films, games, life } = hobbies;

  return (
    <div className="hobbies overflow-hidden">
      {/* ---------- Cover ---------- */}
      <section aria-labelledby="hobbies-heading" className="relative isolate min-h-[88svh] overflow-hidden pt-16">
        <div aria-hidden="true" className="speedlines absolute inset-0 -z-10" />
        <div aria-hidden="true" className="halftone absolute inset-0 -z-10 opacity-40" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          {petals.map((i) => (
            <span
              key={i}
              className="petal"
              style={{
                left: `${(i * 37) % 100}%`,
                animationDelay: `${(i * 0.9) % 8}s`,
                animationDuration: `${9 + (i % 5) * 1.6}s`,
                scale: `${0.6 + (i % 4) * 0.2}`,
              }}
            />
          ))}
        </div>

        <span
          aria-hidden="true"
          lang="ja"
          className="manga-vertical pointer-events-none absolute right-4 top-24 select-none text-[7rem] font-black leading-none sm:right-12 sm:text-[11rem]"
        >
          趣味
        </span>

        <Container className="relative flex min-h-[calc(88svh-4rem)] flex-col justify-center py-16">
          <Link href="/" className="inline-flex min-h-11 items-center text-neutral-300 hover:text-orange-300">
            ← Back to the portfolio
          </Link>
          <p className="mt-6 font-mono text-base uppercase tracking-[0.3em] text-orange-400">Chapter 00 · Off the clock</p>
          <TextEffect
            as="h1"
            id="hobbies-heading"
            text="Outside work"
            className="mt-3 text-6xl font-black uppercase italic leading-[0.9] tracking-tight text-white sm:text-8xl"
          />
          <BlurFade delay={0.4}>
            <p className="speech-bubble relative mt-10 max-w-xl rounded-[2rem] bg-white px-6 py-5 text-lg font-medium text-neutral-900">
              {hobbies.intro}
            </p>
          </BlurFade>
          <span aria-hidden="true" lang="ja" className="sfx mt-10 self-start text-6xl font-black sm:text-7xl">
            ドン!
          </span>
        </Container>
      </section>

      {/* ---------- Audio ---------- */}
      <section aria-labelledby="audio-heading" className="relative border-t border-white/10 py-24 sm:py-32">
        <Container>
          <MangaHeading id="audio-heading" jp="音" kicker="Chapter 01 · Audio" title="Now in my ears" />
          <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
            <BlurFade>
              <div className="manga-panel-dark relative overflow-hidden rounded-lg">
                <div aria-hidden="true" className="halftone absolute inset-0 opacity-30" />
                <IemModel label={audio.model} />
              </div>
            </BlurFade>
            <BlurFade delay={0.1}>
              <div className="item-card relative rounded-lg p-6 sm:p-8">
                <p className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-3 py-1 font-mono text-base font-bold uppercase tracking-widest text-neutral-950">
                  Equipped
                </p>
                <h3 className="mt-4 text-3xl font-black text-white">{audio.model}</h3>
                <dl className="mt-6 divide-y divide-white/10">
                  {audio.setup.map((row) => (
                    <div key={row.label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
                      <dt className="font-mono uppercase tracking-wider text-orange-300">{row.label}</dt>
                      <dd className="text-right text-neutral-100">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </BlurFade>
          </div>

          <h3 className="mt-20 font-mono text-base uppercase tracking-[0.2em] text-neutral-400">On repeat</h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audio.artists.map((artist, i) => (
              <BlurFade as="li" key={artist.title} delay={i * 0.08}>
                <div className="group relative flex items-center gap-4 overflow-hidden rounded-lg border border-white/10 bg-neutral-900/70 p-4 transition-transform duration-300 hover:-translate-y-1">
                  <span aria-hidden="true" className="vinyl relative h-16 w-16 shrink-0 rounded-full" />
                  <div className="min-w-0">
                    <p className="text-lg font-bold text-white">{artist.title}</p>
                    <p lang="ja" className="text-neutral-400">
                      {artist.jp}
                    </p>
                  </div>
                  <span aria-hidden="true" className="ml-auto flex h-8 items-end gap-0.5">
                    {eqBars.map((b) => (
                      <span key={b} className="eq-bar w-1 rounded-sm bg-orange-400" style={{ animationDelay: `${b * 0.13}s` }} />
                    ))}
                  </span>
                </div>
              </BlurFade>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Anime ---------- */}
      <section aria-labelledby="anime-heading" className="relative border-t border-white/10 py-24 sm:py-32">
        <Container>
          <MangaHeading id="anime-heading" jp="アニメ" kicker="Chapter 02 · Anime" title="Series I love" />
          <ul className="manga-page mt-14 grid grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-4">
            {anime.map((show, i) => (
              <BlurFade
                as="li"
                key={show.title}
                delay={i * 0.07}
                className={["col-span-2 sm:col-span-4", "col-span-1 sm:col-span-2", "col-span-1 sm:col-span-2", "col-span-2 sm:col-span-2", "col-span-2 sm:col-span-2"][i % 5]}
              >
                <article className="manga-panel group relative flex h-full min-h-44 flex-col justify-end overflow-hidden p-5">
                  <div aria-hidden="true" className="halftone-ink absolute inset-0" />
                  <span
                    aria-hidden="true"
                    lang="ja"
                    className="manga-panel-jp absolute right-3 top-3 max-h-[58%] text-xl font-black leading-tight sm:text-3xl"
                  >
                    {show.jp}
                  </span>
                  <h3 className="relative pr-6 text-xl font-black uppercase italic leading-tight text-neutral-950 sm:text-2xl">
                    {show.title}
                  </h3>
                  <span aria-hidden="true" className="panel-burst absolute -bottom-6 -left-6 h-20 w-20" />
                </article>
              </BlurFade>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Films ---------- */}
      <section aria-labelledby="films-heading" className="relative border-t border-white/10 py-24 sm:py-32">
        <Container>
          <MangaHeading id="films-heading" jp="映画" kicker="Chapter 03 · Films" title="Films I rewatch" />
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {films.map((film, i) => (
              <BlurFade as="li" key={film.title} delay={i * 0.1}>
                <article className="sky-card group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-lg p-6">
                  <span aria-hidden="true" className="comet" style={{ animationDelay: `${i * 1.3}s` }} />
                  <span aria-hidden="true" className="stars absolute inset-0" />
                  <p lang="ja" aria-hidden="true" className="relative z-[1] text-3xl font-black text-white drop-shadow-lg">
                    {film.jp}
                  </p>
                  <h3 className="relative z-[1] mt-2 text-2xl font-bold text-white">{film.title}</h3>
                  {film.note && <p className="relative z-[1] mt-1 text-white/90">{film.note}</p>}
                </article>
              </BlurFade>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Games ---------- */}
      <section aria-labelledby="games-heading" className="relative border-t border-white/10 py-24 sm:py-32">
        <Container>
          <MangaHeading id="games-heading" jp="ゲーム" kicker="Chapter 04 · Games" title="Player select" />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {games.map((game, i) => (
              <BlurFade as="li" key={game.title} delay={i * 0.1}>
                <article className="pixel-card group relative p-6 sm:p-8">
                  <p className="font-mono text-base uppercase text-orange-300">P{i + 1}</p>
                  <h3 className="mt-2 text-3xl font-black text-white">{game.title}</h3>
                  <p lang="ja" className="mt-1 text-xl text-neutral-300">
                    {game.jp}
                  </p>
                  <p aria-hidden="true" className="blink mt-6 font-mono text-base uppercase tracking-[0.3em] text-orange-400">
                    ▶ Press start
                  </p>
                </article>
              </BlurFade>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Everyday ---------- */}
      <section aria-labelledby="life-heading" className="relative border-t border-white/10 py-24 sm:py-32">
        <Container>
          <MangaHeading id="life-heading" jp="日常" kicker="Chapter 05 · Everyday" title="Slice of life" />
          <div className="mt-14 max-w-3xl">
            <PhotoStack photos={life.map((p) => ({ ...p, caption: p.title }))} />
          </div>
          <BlurFade>
            <p className="speech-bubble relative mt-14 inline-block rounded-[2rem] bg-white px-6 py-4 text-lg font-medium text-neutral-900">
              And the meme collection? Still growing.
            </p>
          </BlurFade>
          <div className="mt-16">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 font-medium text-neutral-950 hover:bg-orange-400"
            >
              ← Back to the portfolio
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
