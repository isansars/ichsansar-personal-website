import type { TechItem } from "@/lib/tech";
import styles from "./TechIcon.module.css";

export default function TechIcon({ tool }: { tool: TechItem }) {
  return (
    <span className={styles.chip}>
      <span className={styles.iconWrap} style={{ "--tool-color": tool.hex } as React.CSSProperties}>
        {tool.path ? (
          <svg viewBox={tool.viewBox} className={styles.icon} aria-hidden="true">
            <path d={tool.path} fill={tool.hex} />
          </svg>
        ) : (
          <span className={styles.monogram} style={{ background: tool.hex }}>
            {tool.monogram}
          </span>
        )}
      </span>
      {tool.name}
    </span>
  );
}
