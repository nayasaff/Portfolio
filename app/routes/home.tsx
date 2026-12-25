import type { Route } from "./+types/home";
import About from "../components/about";
import Contact from "../components/contact";
import Hero from "../components/hero";
import Projects from "../components/projects";
import Skills from "~/components/skills";
import Experience from "~/components/experience";
import Certifications from "~/components/certifications";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Naya Safwan — Creative Developer" },
    { name: "description", content: "Portfolio of Naya Safwan, creative developer and digital designer." },
  ];
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Experience/>
      <Projects />
      <Certifications/>
      <Skills/>
      
      <Contact />
    
    </main>
  );
}
