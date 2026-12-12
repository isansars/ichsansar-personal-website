import Image from "next/image";
import styles from "./About.module.css";
import { SITE } from "@/lib/config";
import { highlights } from "@/lib/data";
import ichsanPhoto from "../../public/assets/ichsan.jpg";
import InkText from "./InkText";
import CountUp from "./CountUp";

const LEDE =
  "I'm Ichsan — product manager, founder, lifelong hustler. Today I lead payment products for Nusacita, Artajasa's subsidiary, and run Hey Dango, where I ship products with a team of AI teammates. Before that: GoTo, Mekari, Mamikos and Paragon, plus a fashion brand of my own. I bridge business and technology to build things people actually use.";

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.statement}>
        <div className={styles.side}>
          <h2 id="about-title" className="label-quote">
            About
          </h2>
        </div>
        <p className={styles.lede}>
          <InkText text={LEDE} />
        </p>
      </div>

      <div className={styles.meta}>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <a href={SITE.linkedinUrl} target="_blank" rel="noreferrer">
          {SITE.linkedinHandle}
        </a>
        <span>{SITE.location}</span>
      </div>

      <div className={styles.split}>
        <figure className={`reveal ${styles.portrait}`} data-cursor="view" data-cursor-label="Hi 👋">
          <Image
            src={ichsanPhoto}
            alt="Ichsan Sholeh Abdurrahim"
            fill
            className={styles.photo}
            placeholder="blur"
            sizes="(max-width: 860px) 100vw, 440px"
          />
          <span className={styles.veil} aria-hidden="true" />
          <figcaption className={styles.caption}>ITB &apos;22 · 6+ yrs in product</figcaption>
        </figure>

        <div className={styles.body}>
          <h3 className={`reveal ${styles.heading}`}>Product thinking meets business execution.</h3>
          <div className={`reveal ${styles.copy}`}>
            <p>
              I&apos;m a Product Manager with hands-on experience building platforms from
              zero-to-one and scaling them across referral, reseller, and system-integrator
              ecosystems. My background spans payments (payment gateway, billing and QRIS
              products at Artajasa), FMCG channel data, proptech supply operations, partner leads
              management, and trust &amp; safety.
            </p>
            <p>
              I graduated with a <strong>Bachelor of Science in Information Systems and
              Technology</strong> from Institut Teknologi Bandung (ITB), and spent a semester on
              exchange at Chonnam National University in South Korea studying Industrial
              Engineering and Management. That mix of technical grounding and business strategy
              is what I bring to every product I own.
            </p>
            <p>
              Alongside my product career, I founded and ran <strong>Aksene</strong>, a fashion
              brand — an experience that sharpened my instincts for operations, partnerships,
              and growth on a budget.
            </p>
          </div>
          <dl className={styles.stats}>
            {highlights.map((h) => (
              <div key={h.label} className={`reveal ${styles.stat}`}>
                <dt className={styles.statLabel}>{h.label}</dt>
                <dd className={styles.statValue}>
                  <CountUp value={h.value} />
                </dd>
              </div>
            ))}
          </dl>
          <div className={styles.actions}>
            <a href="#projects" className="btn btn-solid-ink">
              View work ↓
            </a>
            <a href="#chapters" className="btn">
              Start chapter 01 →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
