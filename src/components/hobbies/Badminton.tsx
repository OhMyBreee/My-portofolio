import Image from "next/image";
import { BlurFade } from "@/components/motion/BlurFade";
import { Container } from "@/components/ui/primitives";
import { hobbies } from "@/content/hobbies";
import { RallyGame } from "./RallyGame";
import { COURT_LINES } from "./Transitions";

const score = "font-display font-black uppercase leading-none font-stretch-[75%]";

/** A court in the site's orange: white lines, a net, a scoreboard and a small rally game. */
export function Badminton() {
  const { photo, racket, string, tension } = hobbies.badminton;
  return (
    <section id="badminton" aria-labelledby="badminton-heading" className="badminton relative isolate py-16 text-black">
      {COURT_LINES.map((x) => (
        <span key={x} aria-hidden="true" className="court-line" style={{ left: `${x}%` }} />
      ))}
      <Container>
        <h2
          id="badminton-heading"
          className="text-center font-display text-[clamp(3.5rem,19.5vw,13.75rem)] font-black uppercase leading-[0.78] tracking-[-0.02em] font-stretch-[62%]"
        >
          Badminton
        </h2>

        <BlurFade className="relative mt-12">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 976px, 100vw"
            className="w-full border-4 border-white"
          />
        </BlurFade>
        <div aria-hidden="true" className="court-net" />

        <BlurFade className="mt-14">
          <dl className="grid grid-cols-1 border-4 border-black md:grid-cols-[1fr_auto]">
            <div className="grid divide-y-4 divide-black border-b-4 border-black md:border-b-0 md:border-r-4">
              {[
                ["Racket", racket],
                ["String", string],
              ].map(([label, value]) => (
                <div key={label} className="px-5 py-6 sm:px-8">
                  <dt className="text-lg font-medium">{label}</dt>
                  <dd className={`${score} mt-1 text-3xl min-[360px]:text-4xl sm:text-6xl`}>{value}</dd>
                </div>
              ))}
            </div>
            <div className="flex flex-col justify-center bg-black px-6 py-6 text-center text-white sm:px-10">
              <dt className="text-lg font-medium">Tension</dt>
              <dd className={`${score} mt-1 flex items-center justify-center gap-3 text-7xl text-orange-400 min-[400px]:text-8xl sm:text-9xl`}>
                {tension[0]}
                <span className="text-5xl text-white">x</span>
                {tension[1]}
              </dd>
            </div>
          </dl>
        </BlurFade>

        <div className="mt-14">
          <RallyGame />
        </div>
      </Container>
    </section>
  );
}
