import styles from "./LogoStrip.module.css";

// Where I've worked, studied with or built for. Names for now; the logos replace them later.
const NAMES = [
  "Artajasa / Nusacita",
  "GoTo / Tokopedia",
  "Mekari",
  "Mamikos",
  "Paragon",
  "Outlier",
  "tiket.com",
  "PwC",
  "Accenture",
  "Bank Indonesia",
  "RCTI+",
  "Agate",
];

/** A running strip of names. It pauses on hover and stands still with reduced motion. */
export default function LogoStrip() {
  const row = (hidden: boolean) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {NAMES.map((name) => (
        <li key={name} className={styles.name}>
          {name}
        </li>
      ))}
    </ul>
  );
  return (
    <section className={styles.strip} aria-label="Companies I've worked with">
      <div className={styles.track}>
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
