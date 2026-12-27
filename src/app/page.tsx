import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Experience } from "@/components/sections/Experience";
import { Research } from "@/components/sections/Research";
import { Skills } from "@/components/sections/Skills";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <Experience />
      <Research />
      <Skills />
      <MoreProjects />
      <About />
      <Contact />
    </>
  );
}
