import { asset } from "@/lib/config";
import styles from "./LogoStrip.module.css";

// Where I've worked and interned. A logo is drawn in the ink colour through a CSS mask, so it follows
// light and dark mode; `ratio` is its width over height, `scale` evens out how big each one looks.
const LOGOS: { name: string; src: string; ratio: number; scale?: number }[] = [
  {
    name: "Artajasa",
    src: "/assets/logos/artajasa.png",
    ratio: 202 / 64,
    scale: 1.1,
  },
  {
    name: "Nusacita",
    src: "/assets/logos/nusacita.png",
    ratio: 83 / 64,
    scale: 1.2,
  },
  { name: "GoTo", src: "/assets/logos/goto.png", ratio: 153 / 64, scale: 1.1 },
  { name: "Tokopedia", src: "/assets/logos/tokopedia.svg", ratio: 400 / 87 },
  { name: "Mekari", src: "/assets/logos/mekari.png", ratio: 331 / 64 },
  { name: "Mamikos", src: "/assets/logos/mamikos.png", ratio: 290 / 64 },
  {
    name: "Paragon",
    src: "/assets/logos/paragon.png",
    ratio: 882 / 120,
    scale: 0.8,
  },
  { name: "Outlier", src: "/assets/logos/outlier.svg", ratio: 83 / 22 },
  { name: "tiket.com", src: "/assets/logos/tiket.png", ratio: 552 / 120 },
  { name: "PwC", src: "/assets/logos/pwc.svg", ratio: 359 / 174, scale: 1.4 },
  { name: "Accenture", src: "/assets/logos/accenture.svg", ratio: 163.4 / 43 },
  {
    name: "Bank Indonesia",
    src: "/assets/logos/bank-indonesia.png",
    ratio: 668 / 120,
    scale: 1.2,
  },
  {
    name: "RCTI+",
    src: "/assets/logos/rcti-plus.svg",
    ratio: 300 / 103,
    scale: 1.2,
  },
  { name: "Agate", src: "/assets/logos/agate.png", ratio: 196 / 64 },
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
                maskImage: `url("${asset(l.src)}")`,
                WebkitMaskImage: `url("${asset(l.src)}")`,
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
