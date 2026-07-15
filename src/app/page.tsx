import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import About from "@/components/About";
import Chapters from "@/components/Chapters";
import Experience from "@/components/Experience";
import Aksene from "@/components/Aksene";
import Education from "@/components/Education";
import ProjectsTeaser from "@/components/ProjectsTeaser";
import Volunteer from "@/components/Volunteer";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Highlights />
      <About />
      <Chapters />
      <Experience />
      <Aksene />
      <Education />
      <ProjectsTeaser />
      <Volunteer />
      <Skills />
      <Contact />
    </>
  );
}
