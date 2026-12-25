import type { Route } from "./+types/home";
import About from "../components/About";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Skills from "~/components/skills";
import Experience from "~/components/Experience";
import Certifications from "~/components/Certifications";
import Reveal from "~/components/Reveal";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Naya Safwan — Creative Developer" },
    { name: "description", content: "Portfolio of Naya Safwan, creative developer and digital designer." },
  ];
}

export default function Home() {
  return (
<main className="overflow-x-clip">
  <Hero />
  <About />
  <Reveal><Experience /></Reveal>
  <Reveal><Projects /></Reveal>
  <Reveal><Certifications /></Reveal>
  <Reveal><Skills /></Reveal>
  <Reveal><Contact /></Reveal>
</main>
  );
}
