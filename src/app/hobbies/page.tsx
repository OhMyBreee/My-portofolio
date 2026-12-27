import { Anime } from "@/components/hobbies/Anime";
import { Audio } from "@/components/hobbies/Audio";
import { Badminton } from "@/components/hobbies/Badminton";
import { SectionDock } from "@/components/hobbies/SectionDock";
import { ShuttleTransition } from "@/components/hobbies/ShuttleTransition";
import { SliceOfLife } from "@/components/hobbies/SliceOfLife";
import { StretchTitle } from "@/components/hobbies/StretchTitle";
import { CourtTransition, HalftoneTransition } from "@/components/hobbies/Transitions";
import { Container } from "@/components/ui/primitives";
import { hobbies } from "@/content/hobbies";
import { pageMetadata } from "@/lib/metadata";
import "./hobbies.css";

export const metadata = pageMetadata({
  title: "My Hobbies",
  description: "Audio gear, anime, badminton and everyday life: what I do outside work.",
  path: "/hobbies",
});

export default function HobbiesPage() {
  return (
    <div className="hobbies">
      <Container className="pb-20 pt-36 sm:mt-8 sm:pt-44">
        <StretchTitle text="My Hobbies" className="text-[clamp(3rem,13vw,9rem)] leading-[0.9] tracking-[-0.04em] text-white" />
        <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-neutral-200 sm:text-xl">{hobbies.intro}</p>
      </Container>
      <Audio />
      <HalftoneTransition />
      <Anime />
      <CourtTransition />
      <Badminton />
      <ShuttleTransition />
      <SliceOfLife />
      <SectionDock />
    </div>
  );
}
