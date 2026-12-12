import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import CityFilm from "@/components/CityFilm";
import About from "@/components/About";
import Chapters from "@/components/Chapters";
import Experience from "@/components/Experience";
import Aksene from "@/components/Aksene";
import Education from "@/components/Education";
import ProjectsTeaser from "@/components/ProjectsTeaser";
import Volunteer from "@/components/Volunteer";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import { SITE } from "@/lib/config";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/opengraph-image`,
  jobTitle: "Product Manager",
  worksFor: { "@type": "Organization", name: "Artajasa" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Bandung Institute of Technology",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jakarta",
    addressCountry: "ID",
  },
  sameAs: [SITE.linkedinUrl, "https://heydango.com"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <main>
        <Hero />
        <Highlights />
        <CityFilm />
        <About />
        <Chapters />
        <Experience />
        <Aksene />
        <Education />
        <ProjectsTeaser />
        <Volunteer />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
