"use client";

import { useCallback, useRef, useState } from "react";
import styles from "./Chapters.module.css";
import { chapters } from "@/lib/data";
import { usePinEnabled, usePinProgress } from "@/lib/usePinProgress";

/**
 * The five chapters, one at a time: the heading stays pinned in the middle of the screen while each
 * chapter fades in and out in the same spot as the page scrolls (opacity only). With reduced motion,
 * or before JavaScript runs, they are a plain list.
 */
export default function Chapters() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinned = usePinEnabled();
  const [active, setActive] = useState(0);
  const n = chapters.length;

  const onProgress = useCallback((p: number) => setActive(Math.min(n - 1, Math.floor(p * n))), [n]);
  usePinProgress(sectionRef, pinned, onProgress);

  // Keyboard users: tabbing to the link in a chapter scrolls the page to where that chapter shows.
  const onFocus = (e: React.FocusEvent) => {
    const section = sectionRef.current;
    const item = (e.target as Element).closest("li");
    if (!pinned || !section || !item) return;
    const i = Number(item.dataset.index);
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / n) * travel, behavior: "instant" });
  };

  return (
    <section
      id="chapters"
      ref={sectionRef}
      className={`${styles.section} ${pinned ? styles.pinned : ""}`}
      style={{ "--n": n } as React.CSSProperties}
      aria-labelledby="chapters-title"
      data-band=""
      data-cursor-dark=""
    >
      <div className={styles.stage}>
        <div className={styles.header}>
          <div className="label-quote">Chapters</div>
          <h2 id="chapters-title" className={styles.heading}>
            The journey, in five chapters
          </h2>
        </div>
        <ol className={styles.list} onFocus={onFocus}>
          {chapters.map((c, i) => (
            <li
              key={c.num}
              data-index={i}
              className={`${styles.item} ${i === active ? styles.on : ""}`}
              aria-current={pinned && i === active ? "step" : undefined}
            >
              <div className={styles.num}>
                {c.num}
                <span className={styles.of}>/{String(n).padStart(2, "0")}</span>
              </div>
              <h3 className={styles.title}>{c.title}</h3>
              <p className={styles.desc}>
                {c.desc}
                {c.link && (
                  <>
                    {" "}
                    <a href={c.link.href} className={styles.link}>
                      {c.link.label}
                    </a>
                  </>
                )}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
