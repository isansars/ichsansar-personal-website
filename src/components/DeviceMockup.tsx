import Image from "next/image";
import styles from "./DeviceMockup.module.css";

/* Realistic device frames (iMac and phone) drawn in CSS, turned to face the text diagonally, with a mirror reflection
   like the MyWallet banner. The site shows a still render of this (scripts/render-mockups.mjs, via /mockup/[slug]):
   a live 3D-tilted element looks soft on ordinary screens. */

function IMac({ src, alt }: { src: string; alt: string }) {
  return (
    <div className={styles.imac}>
      <div className={styles.display}>
        <span className={styles.cam} aria-hidden="true" />
        <Image
          src={src}
          alt={alt}
          width={1280}
          height={800}
          unoptimized
          loading="eager"
          className={styles.imacScreen}
        />
      </div>
      <div className={styles.chin} aria-hidden="true" />
      <div className={styles.neck} aria-hidden="true" />
      <div className={styles.foot} aria-hidden="true" />
    </div>
  );
}

function Phone({ src, alt, statusBg }: { src: string; alt: string; statusBg: string }) {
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
        <Image src={src} alt={alt} width={390} height={844} unoptimized loading="eager" className={styles.phoneImg} />
      </div>
    </div>
  );
}

export default function DeviceMockup({
  desktop,
  phone,
  phoneStatusBg = "#fff",
  alt,
}: {
  desktop: string;
  phone?: string;
  phoneStatusBg?: string;
  alt: string;
}) {
  return (
    <div className={`${styles.stage} ${phone ? styles.withPhone : ""}`}>
      <div className={styles.tilt}>
        <IMac src={desktop} alt={phone ? `${alt} on desktop` : `${alt} screenshot`} />
        {phone && (
          <div className={styles.phoneSlot}>
            <Phone src={phone} alt={`${alt} on a phone`} statusBg={phoneStatusBg} />
          </div>
        )}
      </div>
    </div>
  );
}
