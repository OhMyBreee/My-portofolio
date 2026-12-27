import Image from "next/image";
import { Container } from "@/components/ui/primitives";
import { hobbies } from "@/content/hobbies";
import { GearShelf } from "./GearShelf";
import { LiquidGlass } from "./LiquidGlass";
import { SongShelf } from "./SongShelf";

const subheading = "font-display text-3xl font-light tracking-tight text-white font-stretch-[108%] sm:text-4xl";

/** Liquid glass over ember light. Keep glass out of BlurFade: a parent filter hides what is behind it. */
export function Audio() {
  const { audio } = hobbies;
  return (
    <section id="audio" aria-labelledby="audio-heading" className="audio relative isolate overflow-hidden pb-24 pt-20 sm:pt-28">
      <div aria-hidden="true" className="audio-glow absolute inset-0 -z-20">
        <span className="audio-blob left-[-14%] top-[2%] bg-orange-600" />
        <span className="audio-blob right-[-16%] top-[38%] bg-amber-600 [animation-delay:-7s]" />
        <span className="audio-blob left-[5%] top-[68%] bg-orange-700 [animation-delay:-14s]" />
      </div>
      <Container>
        <h2
          id="audio-heading"
          className="font-display text-7xl font-extralight tracking-tight text-white font-stretch-[125%] sm:text-9xl"
        >
          Audio
        </h2>

        <LiquidGlass className="mt-10 grid gap-6 p-4 sm:p-5 md:grid-cols-2 md:gap-10" radius={40} bezel={44} strength={110} frost={6}>
          <Image
            src={audio.photo.src}
            alt={audio.photo.alt}
            width={1000}
            height={1000}
            priority
            sizes="(min-width: 768px) 440px, 100vw"
            className="aspect-square w-full rounded-[1.35rem] object-cover"
          />
          <div className="flex flex-col justify-center px-3 pb-5 md:p-0 md:pr-5">
            <p className="text-lg text-orange-200">Now in my ears</p>
            <h3 className="mt-2 text-balance font-display text-[clamp(1.75rem,8.2vw,3rem)] font-medium leading-none tracking-tight text-white font-stretch-[115%]">
              {audio.model}
            </h3>
            <dl className="mt-8 space-y-5">
              {audio.setup.map((row) => (
                <div key={row.label}>
                  <dt className="text-orange-100">{row.label}</dt>
                  <dd className="text-lg text-white">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </LiquidGlass>

        <h3 className={`${subheading} mb-8 mt-28`}>Songs I test gear with</h3>
        <SongShelf songs={audio.songs} />

        <h3 className={`${subheading} mb-8 mt-28`}>Gear I have tried</h3>
        <GearShelf groups={audio.tried} />

        {/* <p className="mt-14 max-w-[65ch] text-neutral-300">
          Covers open in YouTube Music. Album artwork and product photos belong to their rights holders.
        </p> */}
      </Container>
    </section>
  );
}
