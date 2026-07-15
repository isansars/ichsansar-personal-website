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
