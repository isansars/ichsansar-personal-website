import { asset } from "@/lib/config";
import styles from "./LogoStrip.module.css";

// Where I've worked and interned. In light mode each logo shows in its own colours; in dark mode it is
// drawn in the ink colour through a mask, so it reads on the dark page. `ratio` is width over height,
// `scale` evens out how big each one looks.
const LOGOS: { name: string; file: string; ratio: number; scale?: number }[] = [
  { name: "Artajasa", file: "artajasa.png", ratio: 3.148, scale: 1.1 },
  { name: "Nusacita", file: "nusacita.png", ratio: 1.297, scale: 1.2 },
  { name: "GoTo", file: "goto.svg", ratio: 2.362, scale: 1.1 },
  { name: "Tokopedia", file: "tokopedia.svg", ratio: 4.598 },
  { name: "Mekari", file: "mekari.svg", ratio: 5.148 },
  { name: "Mamikos", file: "mamikos.png", ratio: 4.25, scale: 1.1 },
  { name: "Paragon", file: "paragon.png", ratio: 7.35, scale: 0.8 },
  { name: "Outlier", file: "outlier.svg", ratio: 3.773 },
  { name: "tiket.com", file: "tiket.png", ratio: 4.6 },
  { name: "PwC", file: "pwc.svg", ratio: 2.069, scale: 1.4 },
  { name: "Accenture", file: "accenture.svg", ratio: 3.791 },
  { name: "Bank Indonesia", file: "bank-indonesia.png", ratio: 5.567, scale: 1.2 },
  { name: "RCTI+", file: "rcti-plus.svg", ratio: 2.913, scale: 1.2 },
  { name: "Agate", file: "agate.png", ratio: 3.063 },
];

/** A running strip of company logos. It pauses on hover and stands still with reduced motion. */
export default function LogoStrip() {
  const row = (hidden: boolean) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {LOGOS.map((l) => (
        <li key={l.name} className={styles.item}>
          <span
            className={styles.logo}
            role="img"
            aria-label={l.name}
            style={
              {
                backgroundImage: `url("${asset(`/assets/logos/color/${l.file}`)}")`,
                maskImage: `url("${asset(`/assets/logos/mask/${l.file.replace(/\.svg$/, ".png")}`)}")`,
                WebkitMaskImage: `url("${asset(`/assets/logos/mask/${l.file.replace(/\.svg$/, ".png")}`)}")`,
                "--ratio": l.ratio,
                "--scale": l.scale ?? 1,
              } as React.CSSProperties
            }
          />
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
