import Image from "next/image";
import Link from "next/link";
import { Caveat } from "next/font/google";
import { BlurFade } from "@/components/motion/BlurFade";
import { Container } from "@/components/ui/primitives";
import { hobbies } from "@/content/hobbies";
import { cn } from "@/lib/utils";

const hand = Caveat({ weight: "700", subsets: ["latin"] });

/** A scrapbook: warm paper, taped photos and handwritten notes. */
export function SliceOfLife() {
  const { photos, memes, games } = hobbies.life;
  return (
    <section id="slice-of-life" aria-labelledby="life-heading" className="life relative overflow-hidden pb-20 pt-8">
      <Container>
        <h2 id="life-heading" className={cn(hand.className, "text-7xl leading-none sm:text-9xl")}>
          Slice of Life
        </h2>

        <ul className="mt-14 grid gap-14 md:grid-cols-[1.15fr_1fr] md:gap-16">
          {photos.map((photo, i) => (
            <BlurFade as="li" key={photo.src} delay={i * 0.1} className={i === 1 ? "md:mt-28" : undefined}>
              <figure className={cn("scrap-photo", i === 0 ? "-rotate-2" : "rotate-3")}>
                <span aria-hidden="true" className="tape" />
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 768px) 460px, 100vw"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className={cn(hand.className, "px-2 pb-2 pt-4 text-3xl leading-none")}>{photo.caption}</figcaption>
              </figure>
            </BlurFade>
          ))}
        </ul>

        <div className="mt-16 grid items-start gap-10 md:mt-8 md:grid-cols-[1.15fr_1fr] md:gap-16">
          <p className={cn(hand.className, "max-w-sm text-4xl leading-tight")}>{memes}</p>
          <div className="scrap-note rotate-1">
            <h3 className={cn(hand.className, "text-3xl leading-none")}>Also playing</h3>
            <p className="mt-2 text-lg">{games.join(" and ")}</p>
          </div>
        </div>

        <Link
          href="/"
          className="mt-20 inline-flex min-h-11 items-center rounded-lg bg-[#3b2a1a] px-5 py-2.5 font-medium text-[#fdf6e8] transition-colors hover:bg-black"
        >
          Back to the portfolio
        </Link>
      </Container>
    </section>
  );
}
