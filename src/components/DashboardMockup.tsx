import type { Project } from "@/lib/projects";
import styles from "./DashboardMockup.module.css";

/**
 * A drawn web-app screen for work that has no public screenshots (internal and partner tools):
 * a browser frame with the app's own menu, stat cards and a lead table, in the project's colours.
 * Labels come from the real product; the bars and rows are illustrative, not data.
 */
export default function DashboardMockup({
  project,
  compact,
}: {
  project: Project;
  compact?: boolean;
}) {
  const d = project.dashboard!;
  const { primary, secondary } = project.palette;
  return (
    <div
      className={`${styles.frame} ${compact ? styles.compact : ""}`}
      style={{ "--dm-primary": primary, "--dm-secondary": secondary } as React.CSSProperties}
      data-dashboard=""
      role="img"
      aria-label={`Illustration of the ${project.title} screen`}
    >
      <div className={styles.chrome} aria-hidden="true">
        <span />
        <span />
        <span />
        <p className={styles.url}>{d.url}</p>
      </div>
      <div className={styles.body} aria-hidden="true">
        <aside className={styles.side}>
          <p className={styles.app}>{d.app}</p>
          {d.nav.map((n, i) => (
            <p key={n} className={`${styles.nav} ${i === 0 ? styles.navOn : ""}`}>
              {n}
            </p>
          ))}
        </aside>
        <div className={styles.main}>
          <div className={styles.stats}>
            {d.stats.map((s, i) => (
              <div key={s} className={styles.stat}>
                <p className={styles.statLabel}>{s}</p>
                <span className={styles.statBar} style={{ width: `${48 + ((i * 17) % 40)}%` }} />
              </div>
            ))}
          </div>
          <div className={styles.chart}>
            {[38, 52, 46, 64, 58, 76, 70, 88].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className={styles.table} style={{ "--cols": d.columns.length } as React.CSSProperties}>
            <div className={styles.thead}>
              {d.columns.map((c) => (
                <p key={c}>{c}</p>
              ))}
            </div>
            {[0, 1, 2].map((r) => (
              <div key={r} className={styles.row}>
                {d.columns.map((c, i) =>
                  i === d.columns.length - 1 ? (
                    <span key={c} className={styles.pill}>
                      {d.statuses[r % d.statuses.length]}
                    </span>
                  ) : (
                    <span key={c} className={styles.cell} style={{ width: `${70 - ((r + i) * 13) % 35}%` }} />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
