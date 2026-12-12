"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Chapters.module.css";
import { chapters } from "@/lib/data";

const PIN_QUERY = "(min-width: 900px) and (prefers-reduced-motion: no-preference)";

/**
 * On wide screens the five chapters sit in a pinned row that slides sideways as the page scrolls
 * down (transform only), with a counter and a progress line. On phones, and with reduced motion,
 * they are a plain grid.
 */
export default function Chapters() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [pinned, setPinned] = useState(false);
  const [current, setCurrent] = useState(1);
  const n = chapters.length;

  useEffect(() => {
    const mql = window.matchMedia(PIN_QUERY);
    const sync = () => setPinned(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (!pinned) {
      section.style.height = "";
      track.style.transform = "";
      return;
    }

    let overflow = 0;
    let frame = 0;
    const measure = () => {
      const viewport = track.parentElement as HTMLElement;
      overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      section.style.height = `${window.innerHeight + overflow}px`;
      update();
    };
    const update = () => {
      frame = 0;
      const top = section.getBoundingClientRect().top;
      const p = overflow > 0 ? Math.min(1, Math.max(0, -top / overflow)) : 0;
      track.style.transform = `translate3d(${-p * overflow}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      setCurrent(Math.min(n, Math.round(p * (n - 1)) + 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Keyboard users: tabbing to a link in a card scrolls the page so that card is in view.
    const onFocus = (e: FocusEvent) => {
      const card = (e.target as Element).closest("li");
      if (!card || overflow === 0) return;
      const i = Array.prototype.indexOf.call(track.children, card);
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: sectionTop + (i / (n - 1)) * overflow });
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    track.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      track.removeEventListener("focusin", onFocus);
    };
  }, [pinned, n]);

  return (
    <section
      id="chapters"
      ref={sectionRef}
      className={`${styles.section} ${pinned ? styles.pinned : ""}`}
      aria-labelledby="chapters-title"
    >
      <div className={styles.sticky}>
        <div className={styles.header}>
          <div>
            <div className="label-quote">Chapters</div>
            <h2 id="chapters-title" className={`reveal ${styles.heading}`}>
              The journey, in five chapters
            </h2>
          </div>
          {pinned && (
            <div className={styles.counter} aria-hidden="true">
              [{String(current).padStart(2, "0")}/{String(n).padStart(2, "0")}]
            </div>
          )}
        </div>
        <div className={styles.viewport}>
          <ol ref={trackRef} className={`stagger ${styles.track}`}>
            {chapters.map((c, i) => (
              <li
                key={c.num}
                className={`reveal ${styles.card} ${c.dark ? styles.cardDark : ""}`}
                style={{ "--stagger-index": i } as React.CSSProperties}
                {...(c.dark ? { "data-dark": "" } : {})}
              >
                <div className={c.dark ? styles.numDark : styles.num}>{c.num}</div>
                <div>
                  <h3 className={styles.title}>{c.title}</h3>
                  <p className={c.dark ? styles.descDark : styles.desc}>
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
                </div>
              </li>
            ))}
          </ol>
        </div>
        {pinned && (
          <div className={styles.progress} aria-hidden="true">
            <span ref={barRef} className={styles.progressBar} />
          </div>
        )}
      </div>
    </section>
  );
}
