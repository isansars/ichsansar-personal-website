import Link from "next/link";
import type { Project } from "@/lib/projects";
import MyWalletMockup from "./MyWalletMockup";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index?: number;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`card-lift reveal ${styles.card}`}
      style={index !== undefined ? ({ "--stagger-index": index } as React.CSSProperties) : undefined}
    >
      <div className={styles.cover}>
        <MyWalletMockup palette={project.palette} coverImage={project.coverImage} compact />
      </div>
      <div className={styles.body}>
        <div className={styles.tags}>
          {project.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="pill">
              {tag}
            </span>
          ))}
        </div>
        <div className={styles.title}>{project.title}</div>
        <div className={styles.role}>
          {project.role} · {project.period}
        </div>
        <p className={styles.summary}>{project.summary}</p>
        <span className={styles.cta}>View case study →</span>
      </div>
    </Link>
  );
}
