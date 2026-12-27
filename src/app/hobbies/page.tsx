import { ArrowDown } from "lucide-react";
import { Anime } from "@/components/hobbies/Anime";
import { Audio } from "@/components/hobbies/Audio";
import { Badminton } from "@/components/hobbies/Badminton";
import { ShuttleTransition } from "@/components/hobbies/ShuttleTransition";
import { SliceOfLife } from "@/components/hobbies/SliceOfLife";
import { CourtTransition, HalftoneTransition } from "@/components/hobbies/Transitions";
import { TextEffect } from "@/components/motion/TextEffect";
import { Container } from "@/components/ui/primitives";
import { hobbies } from "@/content/hobbies";
import { pageMetadata } from "@/lib/metadata";
import "./hobbies.css";

export const metadata = pageMetadata({
  title: "Outside work",
  description: "Audio gear, anime, badminton and everyday life: what I do outside work.",
  path: "/hobbies",
});

const sections = [
  { href: "#audio", label: "Audio" },
  { href: "#anime", label: "Anime" },
  { href: "#badminton", label: "Badminton" },
  { href: "#slice-of-life", label: "Slice of Life" },
];

export default function HobbiesPage() {
  return (
    <div className="hobbies">
      <Container className="pb-24 pt-32 sm:pt-44">
        <TextEffect
          as="h1"
          text="Outside work"
          className="text-5xl font-semibold tracking-tight text-white sm:text-7xl"
        />
        <p className="mt-6 max-w-2xl text-lg text-neutral-200 sm:text-xl">{hobbies.intro}</p>
        <nav aria-label="On this page" className="mt-10">
          <ul className="flex flex-wrap gap-3">
            {sections.map((section) => (
              <li key={section.href}>
                <a
                  href={section.href}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 px-4 font-medium text-white transition-colors hover:border-orange-400 hover:text-orange-300"
                >
                  {section.label}
                  <ArrowDown aria-hidden="true" className="h-4 w-4 text-orange-400 transition-transform group-hover:translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Audio />
      <HalftoneTransition />
      <Anime />
      <CourtTransition />
      <Badminton />
      <ShuttleTransition />
      <SliceOfLife />
      <div aria-hidden="true" className="to-footer h-40" />
    </div>
  );
}
