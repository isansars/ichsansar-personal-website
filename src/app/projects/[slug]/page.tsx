import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import ProjectCover from "@/components/ProjectCover";
import { projects } from "@/lib/projects";
import { SITE } from "@/lib/config";
import styles from "./page.module.css";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${SITE.name}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Nav />
      <div className={styles.page}>
        <Link href="/projects" className={styles.back}>
          ← All projects
        </Link>

        <div className={styles.hero} style={{ background: project.palette.primary }}>
          <div className={styles.heroCover}>
            <ProjectCover project={project} />
          </div>
          <div className={styles.heroText}>
            <div className={styles.tags}>
              {project.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
            <h1 className={`hero-anim ${styles.title}`} style={{ animationDelay: ".08s" }}>
              {project.title}
            </h1>
            <div className={styles.role}>
              {project.role} · {project.period}
            </div>
          </div>
        </div>

        <div className={styles.body}>
          <p className={styles.summary}>{project.summary}</p>

          <div className={`stagger ${styles.metricsGrid}`}>
            {project.metrics.map((m, i) => (
              <div
                key={m.label}
                className={`reveal-scale ${styles.metric}`}
                style={{ "--stagger-index": i } as React.CSSProperties}
              >
                <div className={styles.metricValue}>{m.value}</div>
                <div className={styles.metricLabel}>{m.label}</div>
              </div>
            ))}
          </div>

          {project.video && (
            <figure className={`reveal ${styles.video}`}>
              <video
                src={project.video.src}
                poster={project.video.poster}
                controls
                playsInline
                preload="none"
              />
              <figcaption>{project.video.caption}</figcaption>
            </figure>
          )}

          {project.sections.map((s) => (
            <div key={s.heading} className={`reveal ${styles.caseSection}`}>
              <h2 className={styles.caseHeading}>{s.heading}</h2>
              <p className={styles.caseBody}>{s.body}</p>
              {s.list && (
                <ul className={styles.caseList}>
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {project.gallery && (
            <div className={`reveal ${styles.caseSection}`}>
              <h2 className={styles.caseHeading}>Inside the product</h2>
              <div className={styles.gallery}>
                {project.gallery.map((shot) => (
                  <a key={shot.src} href={shot.src} target="_blank" rel="noreferrer" className={styles.shot}>
                    <Image src={shot.src} alt={shot.caption} width={1280} height={800} sizes="(max-width: 720px) 90vw, 360px" />
                    <span>{shot.caption}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className={styles.links}>
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.download ? undefined : "_blank"}
                rel={link.download ? undefined : "noreferrer"}
                download={link.download}
                className="btn btn-solid-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <Contact />
    </>
  );
}
