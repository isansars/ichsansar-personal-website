import styles from "./Volunteer.module.css";
import { volunteerFeatured, volunteerGroups } from "@/lib/data";

export default function Volunteer() {
  return (
    <div id="volunteer" className={styles.section}>
      <div className="label-quote">Volunteer</div>
      <h2 className={`reveal ${styles.heading}`}>Volunteer &amp; organizations</h2>
      <div className={`stagger ${styles.featuredGrid}`}>
        {volunteerFeatured.map((v, i) => (
          <div
            key={v.name}
            className={`reveal ${styles.card}`}
            style={{ "--stagger-index": i } as React.CSSProperties}
          >
            <div className={styles.cardHead}>
              <strong className={styles.name}>{v.name}</strong>
              <span className={styles.years}>{v.years}</span>
            </div>
            <div className={styles.role}>{v.role}</div>
            <div className={styles.desc}>
              {v.desc}
              {v.link && (
                <>
                  {" "}
                  <a href={v.link.href} className={styles.link}>
                    {v.link.label}
                  </a>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className={`stagger ${styles.groupsGrid}`}>
        {volunteerGroups.map((group, i) => (
          <div
            key={group.label}
            className={`reveal ${styles.groupCard}`}
            style={{ "--stagger-index": i } as React.CSSProperties}
          >
            <div className={styles.groupLabel}>{group.label}</div>
            <div className={styles.groupList}>
              {group.items.map((item) => (
                <div key={`${item.role}-${item.where}`}>
                  <strong className={styles.groupRole}>{item.role}</strong>, {item.where}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
