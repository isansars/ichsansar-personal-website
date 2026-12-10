import styles from "./About.module.css";
import { aboutCards } from "@/lib/data";

export default function About() {
  return (
    <div id="about" className={styles.section}>
      <div className="eyebrow">ABOUT</div>
      <h2 className={`reveal ${styles.heading}`}>Product thinking meets business execution.</h2>
      <div className={styles.grid}>
        <div className={`reveal-left ${styles.copy}`}>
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
        <div className={`stagger ${styles.cards}`}>
          {aboutCards.map((c, i) => (
            <div
              key={c.title}
              className={`card-lift reveal-right ${styles.card}`}
              style={{ "--stagger-index": i } as React.CSSProperties}
            >
              <div className={c.iconColor === "maroon" ? styles.iconMaroon : styles.icon}>
                {c.icon}
              </div>
              <div className={styles.cardTitle}>{c.title}</div>
              <div className={styles.cardDesc}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
