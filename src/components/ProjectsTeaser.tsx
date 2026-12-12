import { asset, mockupAt } from "@/lib/config";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import styles from "./ProjectsTeaser.module.css";

export default function ProjectsTeaser() {
  return (
    <div id="projects" className={styles.section}>
      <div className={styles.header}>
        <h2 className={`reveal ${styles.heading}`}>Projects</h2>
        <Link href="/projects" className={styles.viewAll}>
          View all projects →
        </Link>
      </div>
      <div className={`stagger ${styles.list}`}>
        {projects.map((project, i) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className={`reveal ${styles.row}`}
            style={{ "--stagger-index": i } as React.CSSProperties}
          >
            {project.coverMockup ? (
              // The same device mockup as the project banner, on the banner's colour.
              <span
                className={`${styles.thumb} ${styles.thumbMockup}`}
                style={{ background: `color-mix(in srgb, ${project.palette.primary} 80%, black)` }}
              >
                <Image src={asset(mockupAt(project.coverMockup.src, 288))} alt="" fill sizes="96px" />
              </span>
            ) : (
              project.coverImage && (
                <span
                  className={`${styles.thumb} ${project.coverKind !== "mywallet" ? styles.thumbBrowser : ""}`}
                  style={{ background: project.palette.primary }}
                >
                  <Image src={asset(project.coverImage)} alt="" fill sizes="96px" />
                </span>
              )
            )}
            <div className={styles.rowMain}>
              <span className={styles.rowTitle}>{project.title}</span>
              <span className={styles.rowContext}>
                {project.role} · {project.period}
              </span>
            </div>
            <span className={styles.rowArrow}>→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
