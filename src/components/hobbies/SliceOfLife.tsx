import Image from "next/image";
import Link from "next/link";
import { Caveat } from "next/font/google";
import { BlurFade } from "@/components/motion/BlurFade";
import { Container, buttonStyles } from "@/components/ui/primitives";
import { hobbies } from "@/content/hobbies";
import { cn } from "@/lib/utils";
import { DragPhoto } from "./DragPhoto";

const hand = Caveat({ weight: "700", subsets: ["latin"] });

/** Photos taped to a dark desk. The handwriting is only for captions. */
export function SliceOfLife() {
  const { photos } = hobbies.life;
  return (
    <section id="slice-of-life" aria-labelledby="life-heading" className="life relative overflow-hidden pb-36 pt-8">
      <Container>
        <h2
          id="life-heading"
          className="font-display text-6xl font-semibold leading-[0.95] tracking-tight text-[#fff4e8] font-stretch-[100%] sm:text-9xl"
        >
          Slice of Life
        </h2>
        <p className="mt-6 text-lg text-neutral-300 pointer-coarse:hidden">Pick the photos up and move them around.</p>

        <ul className="mt-14 grid gap-14 md:grid-cols-[1.15fr_1fr] md:gap-16">
          {photos.map((photo, i) => (
            <BlurFade as="li" key={photo.src} delay={i * 0.1} className={i === 1 ? "md:mt-28" : undefined}>
              <DragPhoto tilt={i === 0 ? -2 : 3}>
                <span aria-hidden="true" className="tape" />
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  draggable={false}
                  sizes="(min-width: 768px) 460px, 100vw"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className={cn(hand.className, "px-2 pb-2 pt-4 text-3xl leading-none")}>{photo.caption}</figcaption>
              </DragPhoto>
            </BlurFade>
          ))}
        </ul>

        <Link href="/" className={cn(buttonStyles.primary, "mt-24")}>
          Back to the portfolio
        </Link>
      </Container>
    </section>
  );
}
