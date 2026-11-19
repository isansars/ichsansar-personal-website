import Image from "next/image";
import styles from "./BrowserShot.module.css";

export default function BrowserShot({
  src,
  alt,
  url,
  compact,
  priority,
}: {
  src: string;
  alt: string;
  url: string;
  compact?: boolean;
  priority?: boolean;
}) {
  return (
    <div className={`${styles.window} ${compact ? styles.compact : ""}`}>
      <div className={styles.chrome} aria-hidden="true">
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.url}>{url}</span>
      </div>
      <Image
        src={src}
        alt={alt}
        width={1280}
        height={800}
        sizes={compact ? "(max-width: 720px) 90vw, 360px" : "(max-width: 720px) 90vw, 560px"}
        className={styles.shot}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? "eager" : undefined}
      />
    </div>
  );
}
