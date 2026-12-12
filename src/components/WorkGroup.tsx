import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { asset } from "@/lib/config";
import ProjectCover from "./ProjectCover";
import styles from "./WorkGroup.module.css";

/**
 * A group of selected work: each project gets large rounded tiles (its mockup and two screens),
 * grey until hover, with the role and title in large type beside them. Sides alternate.
 * `start` is the position of the group's first project across the page, so numbering and sides run on.
 */
export default function WorkGroup({
  id,
  label,
  slugs,
  start = 0,
}: {
  id?: string;
  label: string;
  slugs: string[];
  start?: number;
}) {
  const list = slugs.map((s) => projects.find((p) => p.slug === s)).filter((p) => p !== undefined);

  return (
    <section id={id} className={styles.section} aria-label={label}>
      <div className="label-quote">{label}</div>
      <div className={styles.blocks}>
        {list.map((project, k) => {
          const i = start + k;
          const href = `/projects/${project.slug}`;
          const shots = (project.gallery ?? []).filter((s) => !s.portrait).slice(0, 2);
          return (
            <article key={project.slug} className={`${styles.block} ${i % 2 ? styles.flip : ""}`}>
              {/* The tiles repeat the title link for the mouse; keyboard and screen readers use the title. */}
              <Link
                href={href}
                className={`reveal ${styles.tiles}`}
                tabIndex={-1}
                aria-hidden="true"
                data-cursor="view"
                data-cursor-label="View case"
              >
                <span
                  className={`${styles.tile} ${styles.main}`}
                  style={{ "--tile-tint": project.palette.primary } as React.CSSProperties}
                >
                  <span className={styles.cover}>
                    <ProjectCover project={project} compact priority={false} />
                  </span>
                  <span className={styles.veil} />
                </span>
                {shots.map((shot) => (
                  <span key={shot.src} className={`${styles.tile} ${styles.shot}`}>
                    <Image
                      src={asset(shot.src)}
                      alt=""
                      width={1280}
                      height={800}
                      sizes="(max-width: 860px) 50vw, 340px"
                      className={styles.shotImg}
                    />
                    <span className={styles.veil} />
                  </span>
                ))}
              </Link>

              <div className={styles.meta}>
                <div className={styles.index} aria-hidden="true">
                  ({String(i + 1).padStart(2, "0")})
                </div>
                <p className={styles.role}>{project.role}</p>
                <h3 className={`reveal ${styles.title}`}>
                  <Link href={href} className={styles.titleLink}>
                    {project.title}
                  </Link>
                </h3>
                <p className={styles.period}>{project.period}</p>
                <ul className={styles.tags}>
                  {project.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link href={href} className="btn" aria-hidden="true" tabIndex={-1}>
                  View case →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
