import styles from "./Chapters.module.css";
import { chapters } from "@/lib/data";

export default function Chapters() {
  return (
    <div id="chapters" className={styles.section}>
      <div className={styles.header}>
        <h2 className={`reveal ${styles.heading}`}>The journey, in five chapters</h2>
      </div>
      <div className={`stagger ${styles.grid}`}>
        {chapters.map((c, i) => (
          <div
            key={c.num}
            className={`card-lift reveal ${styles.card} ${c.dark ? styles.cardDark : ""}`}
            style={{ "--stagger-index": i } as React.CSSProperties}
          >
            <div className={c.dark ? styles.numDark : styles.num}>{c.num}</div>
            <div className={styles.title}>{c.title}</div>
            <div className={c.dark ? styles.descDark : styles.desc}>
              {c.desc}
              {c.link && (
                <>
                  {" "}
                  <a href={c.link.href} className={styles.link}>
                    {c.link.label}
                  </a>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
