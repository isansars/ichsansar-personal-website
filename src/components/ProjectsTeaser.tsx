import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectCover from "./ProjectCover";
import styles from "./ProjectsTeaser.module.css";

export default function ProjectsTeaser() {
  return (
    <div id="projects" className={styles.section}>
      <div className={styles.header}>
        <div>
          <div className="label-quote">Selected work</div>
          <h2 className={`reveal ${styles.heading}`}>Projects</h2>
        </div>
        <Link href="/projects" className={styles.viewAll}>
          View all projects →
        </Link>
      </div>
      <div className={styles.grid}>
        {projects.map((project, i) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className={`reveal ${styles.tile}`}
            style={{ "--stagger-index": i % 2 } as React.CSSProperties}
            data-cursor="view"
            data-cursor-label="View case"
          >
            <span
              className={styles.media}
              style={{ "--tile": project.palette.primary } as React.CSSProperties}
            >
              <span className={styles.cover}>
                <ProjectCover project={project} compact priority={false} />
              </span>
              {/* A grey layer that mutes the colour; it fades out on hover (opacity only). */}
              <span className={styles.veil} aria-hidden="true" />
              <span className={styles.index} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
            </span>
            <span className={styles.meta}>
              <span className={styles.context}>
                {project.role} · {project.period}
              </span>
              <span className={styles.title}>
                {project.title}
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
