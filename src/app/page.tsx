import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Overview } from "@/components/sections/overview";
import { Projects } from "@/components/sections/projects";
import { TechMarquee } from "@/components/sections/tech-marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <Overview />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}
