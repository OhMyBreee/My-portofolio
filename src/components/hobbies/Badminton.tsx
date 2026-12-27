import Image from "next/image";
import { Barlow_Condensed } from "next/font/google";
import { BlurFade } from "@/components/motion/BlurFade";
import { Container } from "@/components/ui/primitives";
import { hobbies } from "@/content/hobbies";
import { cn } from "@/lib/utils";
import { COURT_LINES } from "./Transitions";

const display = Barlow_Condensed({ weight: "700", style: "italic", subsets: ["latin"] });

/** A badminton court: flat green, white lines, a net and a scoreboard. */
export function Badminton() {
  const { photo, racket, string, tension } = hobbies.badminton;
  return (
    <section id="badminton" aria-labelledby="badminton-heading" className="badminton relative isolate py-16 text-white">
      {COURT_LINES.map((x) => (
        <span key={x} aria-hidden="true" className="court-line" style={{ left: `${x}%` }} />
      ))}
      <Container>
        <h2
          id="badminton-heading"
          className={cn(display.className, "text-center text-[clamp(4rem,19vw,13rem)] uppercase leading-[0.8] tracking-tight")}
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

        <BlurFade className="mt-12">
          <dl className="grid border-4 border-white bg-[#0b2f1f] md:grid-cols-[1fr_auto]">
            <div className="grid divide-y-4 divide-white border-b-4 border-white md:border-b-0 md:border-r-4">
              {[
                ["Racket", racket],
                ["String", string],
              ].map(([label, value]) => (
                <div key={label} className="px-6 py-6 sm:px-8">
                  <dt className="text-lg text-emerald-100">{label}</dt>
                  <dd className={cn(display.className, "text-4xl uppercase leading-tight sm:text-5xl")}>{value}</dd>
                </div>
              ))}
            </div>
            <div className="flex flex-col justify-center px-6 py-6 text-center sm:px-10">
              <dt className="text-lg text-emerald-100">Tension</dt>
              <dd className={cn(display.className, "mt-1 flex items-center justify-center gap-4 text-8xl leading-none text-yellow-300 sm:text-9xl")}>
                {tension[0]}
                <span className="text-5xl text-white">x</span>
                {tension[1]}
              </dd>
            </div>
          </dl>
        </BlurFade>
      </Container>
    </section>
  );
}
