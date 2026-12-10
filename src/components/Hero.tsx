import Image from "next/image";
import styles from "./Hero.module.css";
import { OPEN_TO_WORK, SITE } from "@/lib/config";
import ichsanPhoto from "../../public/assets/ichsan.jpg";
import PhotoTilt from "./PhotoTilt";

export default function Hero() {
  return (
    <div id="top" className={styles.hero}>
      <div>
        {OPEN_TO_WORK && (
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            chapter 00 — open to product roles
          </div>
        )}
        <h1 className={`hero-anim ${styles.title}`} style={{ animationDelay: ".08s" }}>
          A story told in <em>products</em>, from Depok to Jakarta.
        </h1>
        <p className={`hero-anim ${styles.lede}`} style={{ animationDelay: ".18s" }}>
          I&apos;m Ichsan — product manager, founder, lifelong hustler. Today I lead
          payment products for Nusacita, Artajasa&apos;s subsidiary, and run Hey Dango, where I ship
          products with a team of AI teammates. Before that: GoTo, Klikoo, Mekari, Mamikos and
          Paragon, plus a fashion brand of my own. I
          bridge business and technology to build things people actually use.
        </p>
        <div className={`hero-anim ${styles.meta}`} style={{ animationDelay: ".28s" }}>
          <span>✉ {SITE.email}</span>
          <span>{SITE.linkedinHandle}</span>
          <span>{SITE.location}</span>
        </div>
        <div className={`hero-anim ${styles.actions}`} style={{ animationDelay: ".38s" }}>
          <a href="#chapters" className="btn btn-solid-ink">
            Start chapter 01 →
          </a>
          <a href="#work" className="btn btn-outline-ink">
            View work
          </a>
        </div>
      </div>
      <div className={`hero-anim ${styles.photoWrap}`} style={{ animationDelay: ".3s" }}>
        <div className={styles.photoBackdrop} />
        <PhotoTilt className={styles.photoFrame} data-cursor="view" data-cursor-label="Hi 👋">
          <Image
            src={ichsanPhoto}
            alt="Ichsan Sholeh Abdurrahim"
            fill
            className={styles.photo}
            placeholder="blur"
            fetchPriority="high"
            loading="eager"
            sizes="(max-width: 860px) 100vw, 380px"
          />
        </PhotoTilt>
        <div className={styles.caption}>ITB &apos;22 · 4+ yrs in product</div>
      </div>
      <a href="#about" className={styles.scrollCue} aria-label="Scroll to explore">
        <span className={styles.scrollCueDot} />
      </a>
    </div>
  );
}
