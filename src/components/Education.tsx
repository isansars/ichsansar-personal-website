import styles from "./Education.module.css";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <div id="education" className={styles.section}>
      <div className={styles.header}>
        <div>
          <div className="label-quote">Education</div>
          <h2 className={`reveal ${styles.heading}`}>Education &amp; scholarships</h2>
        </div>
        <div className={styles.range}>2018 — 2022</div>
      </div>
      <div className={`stagger ${styles.grid}`}>
        {education.primary.map((school, i) => (
          <div
            key={school.name}
            className={`card-lift reveal ${styles.card}`}
            style={{ "--stagger-index": i } as React.CSSProperties}
          >
            <div className={styles.cardHead}>
              <strong className={styles.name}>{school.name}</strong>
              <span className={styles.years}>{school.years}</span>
            </div>
            <div className={styles.track}>{school.track}</div>
            <div className={styles.desc}>{school.desc}</div>
            <div className={styles.tags}>
              {school.tags.map((tag) => (
                <span key={tag} className="pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={`card-lift reveal ${styles.highSchool}`}>
        <div className={styles.cardHead}>
          <strong className={styles.name}>{education.highSchool.name}</strong>
          <span className={styles.years}>{education.highSchool.years}</span>
        </div>
        <div className={styles.trackLast}>{education.highSchool.track}</div>
      </div>
    </div>
  );
}
