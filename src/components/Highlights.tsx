import styles from "./Highlights.module.css";
import { highlights } from "@/lib/data";
import CountUp from "./CountUp";

export default function Highlights() {
  return (
    <div className={styles.section}>
      <div className={`stagger ${styles.grid}`}>
        {highlights.map((h, i) => (
          <div
            key={h.label}
            className={`card-lift reveal-scale ${styles.card}`}
            style={{ "--stagger-index": i } as React.CSSProperties}
          >
            <div className={styles.value}>
              <CountUp value={h.value} />
            </div>
            <div className={styles.label}>{h.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
