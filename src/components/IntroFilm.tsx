"use client";

import { useCallback, useEffect, useRef } from "react";
import { SITE, asset } from "@/lib/config";
import { CITY_FILM } from "@/lib/film";
import { usePinEnabled, usePinProgress } from "@/lib/usePinProgress";
import styles from "./IntroFilm.module.css";

/**
 * The opening screen: footage above the clouds, a giant "ichsan." that slides away as you scroll, and the
 * headline that takes its place. With reduced motion it is one still screen with the headline.
 */
export default function IntroFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pinned = usePinEnabled();

  const onProgress = useCallback((p: number) => {
    sectionRef.current?.style.setProperty("--p", p.toFixed(4));
  }, []);
  usePinProgress(sectionRef, pinned, onProgress);

  const start = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.src) video.src = asset(window.innerWidth < 760 ? CITY_FILM.small : CITY_FILM.large);
    video.play().catch(() => {});
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!video || !CITY_FILM.ready || reduced || saveData) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, [start]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`${styles.intro} ${pinned ? styles.pinned : ""}`}
      data-dark=""
    >
      <div className={styles.sticky}>
        {CITY_FILM.ready ? (
          <video
            ref={videoRef}
            className={styles.video}
            poster={asset(CITY_FILM.poster)}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />
        ) : (
          <div className={styles.video} aria-hidden="true" />
        )}
        <div className={styles.scrim} aria-hidden="true" />

        <div className={styles.wordmark} aria-hidden="true">
          ichsan.
        </div>

        <div className={styles.copy}>
          <div className={styles.lead}>
            <p className={styles.fullname}>{SITE.name}</p>
            <h1 className={styles.headline}>
              Product manager building payment and AI <em>products</em> in Jakarta.
            </h1>
          </div>
        </div>

        <div className={styles.foot}>
          <span className={styles.cue}>Scroll</span>
          {CITY_FILM.ready && (
            <div className={styles.film}>
              <p className={styles.credit}>
                Footage:{" "}
                <a href={CITY_FILM.sourceUrl} target="_blank" rel="noreferrer">
                  {CITY_FILM.author}
                </a>
                , {CITY_FILM.license}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
