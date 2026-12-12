import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import { SITE } from "@/lib/config";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `Projects — ${SITE.name}`,
  description:
    "Selected case studies and past projects by Ichsan Sholeh Abdurrahim.",
  openGraph: {
    title: `Projects — ${SITE.name}`,
    description:
      "Selected case studies and past projects by Ichsan Sholeh Abdurrahim.",
    url: `${SITE.url}/projects/`,
    images: [{ url: `${SITE.url}/og.png`, width: 1200, height: 630 }],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main>
        <div className={styles.header}>
          <div className="eyebrow">SELECTED WORK</div>
          <h1
            className={`hero-anim ${styles.heading}`}
            style={{ animationDelay: ".08s" }}
          >
            Projects
          </h1>
          <p
            className={`hero-anim ${styles.intro}`}
            style={{ animationDelay: ".18s" }}
          >
            A closer look at things I&apos;ve built end to end — research,
            design, and validation, not just shipped features.
          </p>
        </div>
        <div className={`stagger ${styles.grid}`}>
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </main>
      <Contact />
    </>
  );
}
