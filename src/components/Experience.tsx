import { asset } from "@/lib/config";
import styles from "./Experience.module.css";
import { experience, type DotStyle } from "@/lib/data";

const dotClass: Record<DotStyle, string> = {
  current: styles.dotCurrent,
  hollow: styles.dotHollow,
  maroon: styles.dotMaroon,
  muted: styles.dotMuted,
};

export default function Experience() {
  return (
    <div id="experience" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <div className="label-quote">Work</div>
            <h2 className={`reveal ${styles.heading}`}>Experience</h2>
          </div>
          <div className={styles.range}>2020 — present</div>
        </div>
        <div className={styles.timeline}>
          {experience.map((item) => (
            <div key={`${item.company}-${item.years}`} className={`reveal ${styles.row}`}>
              <div className={styles.year}>{item.years}</div>
              <div className={styles.rail}>
                <div className={item.short ? styles.lineShort : styles.line} />
                <div className={dotClass[item.dot]} />
              </div>
              <div
                className={`${styles.card} ${item.maroon ? styles.cardMaroon : ""}`}
              >
                <div className={styles.cardHead}>
                  <strong className={styles.company}>{item.company}</strong>
                  <span className={styles.location}>{item.location}</span>
                </div>
                <div className={item.roleMaroon ? styles.roleMaroon : styles.role}>
                  {item.role}
                </div>
                <div className={styles.desc}>
                  {item.desc}
                  {item.link && (
                    <>
                      {" "}
                      <a href={asset(item.link.href)} className={item.maroon ? styles.linkMaroon : styles.link}>
                        {item.link.label}
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
