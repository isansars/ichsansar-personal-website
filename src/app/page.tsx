import Nav from "@/components/Nav";
import IntroFilm from "@/components/IntroFilm";
import About from "@/components/About";
import LogoStrip from "@/components/LogoStrip";
import WorkGroup from "@/components/WorkGroup";
import Chapters from "@/components/Chapters";
import AboutTrack from "@/components/AboutTrack";
import Experience from "@/components/Experience";
import Aksene from "@/components/Aksene";
import Education from "@/components/Education";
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
        <IntroFilm />
        <About />
        <LogoStrip />
        <WorkGroup id="projects" label="Selected work" slugs={["dango-board", "dango-studio"]} />
        <Chapters />
        <WorkGroup label="More work" slugs={["finny", "mywallet"]} start={2} />
        <WorkGroup
          label="At Mekari"
          slugs={["mekari-partner-platform", "mekari-referral-disbursement", "mekari-internal-tools"]}
          start={4}
        />
        <WorkGroup
          label="At Tokopedia"
          slugs={["tokopedia-brand-ip-portal", "tokopedia-digital-goods-b2b2c"]}
          start={7}
        />
        <WorkGroup label="At Mamikos" slugs={["mamikos-singgahsini"]} start={9} />
        <AboutTrack />
        <Experience />
        <Aksene />
        <Education />
        <Volunteer />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
