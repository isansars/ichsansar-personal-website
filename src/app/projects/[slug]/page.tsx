import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import ProjectCover from "@/components/ProjectCover";
import ProjectGallery from "@/components/ProjectGallery";
import { projects } from "@/lib/projects";
import { SITE, asset } from "@/lib/config";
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
  const title = `${project.title} — ${SITE.name}`;
  return {
    title,
    description: project.summary,
    openGraph: {
      type: "article",
      title,
      description: project.summary,
      url: `${SITE.url}/projects/${project.slug}/`,
      images: [{ url: `${SITE.url}/projects/${project.slug}/og.png`, width: 1200, height: 630, alt: project.title }],
    },
    twitter: { card: "summary_large_image", images: [`${SITE.url}/projects/${project.slug}/og.png`] },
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
      <main>
        <div className={styles.page}>
          <Link href="/projects" className={styles.back}>
            ← All projects
          </Link>

          <div
            className={styles.hero}
            style={{
              background: `color-mix(in srgb, ${project.palette.primary} 80%, black)`,
            }}
          >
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
              <h1
                className={`hero-anim ${styles.title}`}
                style={{ animationDelay: ".08s" }}
              >
                {project.title}
              </h1>
              <div className={styles.role}>
                {project.role} · {project.period}
              </div>
            </div>
          </div>

          <div className={styles.body}>
            <p className={styles.summary}>{project.summary}</p>

            {project.metrics.length > 0 && (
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
            )}

            {project.video && (
              <figure className={`reveal ${styles.video}`}>
                <video
                  src={asset(project.video.src)}
                  poster={asset(project.video.poster)}
                  controls
                  playsInline
                  preload="none"
                />
                <figcaption>{project.video.caption}</figcaption>
              </figure>
            )}

            {project.youtube && (
              <figure className={`reveal ${styles.video}`}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${project.youtube.id}?rel=0`}
                  title={project.youtube.title}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
                <figcaption>{project.youtube.caption}</figcaption>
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
                <ProjectGallery shots={project.gallery} />
              </div>
            )}

            <div className={styles.links}>
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={asset(link.href)}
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
      </main>
      <Contact />
    </>
  );
}
