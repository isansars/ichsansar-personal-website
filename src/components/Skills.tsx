import styles from "./Skills.module.css";
import { skills } from "@/lib/data";
import { technical } from "@/lib/tech";
import TechIcon from "./TechIcon";

export default function Skills() {
  const techCard = skills.find((s) => s.tools);
  const textCards = skills.filter((s) => !s.tools);

  return (
    <div className={styles.section}>
      <div className="label-quote">Skills</div>
      <h2 className={`reveal ${styles.heading}`}>Skills &amp; certifications</h2>
      <div className={styles.stack}>
        {techCard && (
          <div className={`card-lift reveal ${styles.techCard}`}>
            <div className={styles.label}>{techCard.label.toUpperCase()}</div>
            <div className={`stagger ${styles.techGrid}`}>
              {technical.map((tool, i) => (
                <span key={tool.name} style={{ "--stagger-index": i } as React.CSSProperties}>
                  <TechIcon tool={tool} />
                </span>
              ))}
            </div>
            <div className={styles.techNote}>+ {techCard.content}</div>
          </div>
        )}
        <div className={`stagger ${styles.grid}`}>
          {textCards.map((s, i) => (
            <div
              key={s.label}
              className={`card-lift reveal ${styles.card}`}
              style={{ "--stagger-index": i } as React.CSSProperties}
            >
              <div className={styles.label}>{s.label.toUpperCase()}</div>
              <div className={styles.content}>{s.content}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
