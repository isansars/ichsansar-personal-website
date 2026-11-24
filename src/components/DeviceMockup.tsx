import Image from "next/image";
import styles from "./DeviceMockup.module.css";

/* Realistic device frames (iMac and phone) drawn in CSS, turned to face the text diagonally, with a mirror reflection like the MyWallet banner. */

function IMac({ src, alt, priority, sizes }: { src: string; alt: string; priority?: boolean; sizes: string }) {
  return (
    <div className={styles.imac}>
      <div className={styles.display}>
        <span className={styles.cam} aria-hidden="true" />
        <Image
          src={src}
          alt={alt}
          width={1280}
          height={800}
          sizes={sizes}
          className={styles.imacScreen}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? "eager" : undefined}
        />
      </div>
      <div className={styles.chin} aria-hidden="true" />
      <div className={styles.neck} aria-hidden="true" />
      <div className={styles.foot} aria-hidden="true" />
    </div>
  );
}

function Phone({ src, alt, statusBg, sizes }: { src: string; alt: string; statusBg: string; sizes: string }) {
  return (
    <div className={styles.phone}>
      <span className={`${styles.btn} ${styles.btnL1}`} aria-hidden="true" />
      <span className={`${styles.btn} ${styles.btnL2}`} aria-hidden="true" />
      <span className={`${styles.btn} ${styles.btnR}`} aria-hidden="true" />
      <div className={styles.phoneScreen} style={{ background: statusBg }}>
        <div className={styles.status} aria-hidden="true">
          <span>9:41</span>
          <span className={styles.island} />
          <span className={styles.icons}>
            <i />
            <i />
            <i />
          </span>
        </div>
        <Image src={src} alt={alt} width={390} height={844} sizes={sizes} className={styles.phoneImg} />
      </div>
    </div>
  );
}

export default function DeviceMockup({
  desktop,
  phone,
  phoneStatusBg = "#fff",
  alt,
  compact,
  priority,
}: {
  desktop: string;
  phone?: string;
  phoneStatusBg?: string;
  alt: string;
  compact?: boolean;
  priority?: boolean;
}) {
  return (
    <div className={`${styles.stage} ${phone ? styles.withPhone : ""} ${compact ? styles.compact : ""}`}>
      <div className={styles.tilt}>
        <IMac
          src={desktop}
          alt={phone ? `${alt} on desktop` : `${alt} screenshot`}
          priority={priority}
          sizes={compact ? "(max-width: 720px) 80vw, 320px" : "(max-width: 720px) 85vw, 480px"}
        />
        {phone && (
          <div className={styles.phoneSlot}>
            <Phone src={phone} alt={`${alt} on a phone`} statusBg={phoneStatusBg} sizes={compact ? "80px" : "140px"} />
          </div>
        )}
      </div>
    </div>
  );
}
