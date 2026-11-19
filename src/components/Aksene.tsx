import Image from "next/image";
import styles from "./Aksene.module.css";
import campaignPhoto from "../../public/assets/aksene-campaign-photo.jpg";
import outfitsPhoto from "../../public/assets/aksene-outfits.jpg";

export default function Aksene() {
  return (
    <div id="aksene" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.watermark} aria-hidden="true" />
        <div className={styles.eyebrow}>THE JOURNEY OF</div>
        <div className={styles.header}>
          <h2 className={`reveal ${styles.heading}`}>The Aksene Chapter</h2>
          <div className={styles.meta}>FOUNDER · 2023 — 2025 · BANDUNG</div>
        </div>
        <div className={`stagger ${styles.grid}`}>
          <div className={`reveal ${styles.quoteCard}`} style={{ "--stagger-index": 0 } as React.CSSProperties}>
            <p className={styles.quote}>
              &ldquo;Business is more than profit — it is a tool for empowerment.&rdquo;
            </p>
            <div className={styles.quoteDesc}>
              A clothing brand built from zero with product discipline: e-commerce channels
              on Shopee &amp; TikTok Shop, vendor partnerships, and campaign operations on
              Meta — where every seam is a product decision.
            </div>
          </div>
          <div
            className={`img-zoom reveal ${styles.photo}`}
            style={{ "--stagger-index": 1 } as React.CSSProperties}
            data-cursor="view"
            data-cursor-label="Campaign"
          >
            <Image
              src={campaignPhoto}
              alt="Aksene campaign"
              fill
              className={styles.photoImg}
              sizes="(max-width: 900px) 100vw, 33vw"
            />
          </div>
          <div
            className={`img-zoom reveal ${styles.photo}`}
            style={{ "--stagger-index": 2 } as React.CSSProperties}
            data-cursor="view"
            data-cursor-label="Lookbook"
          >
            <Image
              src={outfitsPhoto}
              alt="Aksene outfit inspiration"
              fill
              className={styles.photoImg}
              sizes="(max-width: 900px) 100vw, 33vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
