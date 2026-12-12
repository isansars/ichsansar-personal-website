"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/config";
import { CITY_FILM } from "@/lib/film";
import { usePinEnabled, usePinProgress } from "@/lib/usePinProgress";
import styles from "./IntroFilm.module.css";

/**
 * The opening screen: Jakarta footage, a giant "ichsan." that slides away as you scroll, and the
 * headline that takes its place. With reduced motion it is one still screen with the headline.
 */
export default function IntroFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pinned = usePinEnabled();
  const [playing, setPlaying] = useState(false);
  const [stoppedByUser, setStoppedByUser] = useState(false);

  const onProgress = useCallback((p: number) => {
    sectionRef.current?.style.setProperty("--p", p.toFixed(4));
  }, []);
  usePinProgress(sectionRef, pinned, onProgress);

  const start = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.src) video.src = asset(window.innerWidth < 760 ? CITY_FILM.small : CITY_FILM.large);
    video.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    );
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!video || !CITY_FILM.ready || reduced || saveData || stoppedByUser) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else {
        video.pause();
        setPlaying(false);
      }
    });
    io.observe(video);
    return () => io.disconnect();
  }, [stoppedByUser, start]);

  const toggle = () => {
    if (playing) {
      videoRef.current?.pause();
      setPlaying(false);
      setStoppedByUser(true);
    } else {
      setStoppedByUser(false);
      start();
    }
  };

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
          <h1 className={styles.headline}>
            A story told in <em>products</em>, from Depok to Jakarta.
          </h1>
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
              <button
                type="button"
                className={styles.toggle}
                onClick={toggle}
                aria-label={playing ? "Pause the background video" : "Play the background video"}
              >
                {playing ? (
                  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                    <rect x="3" y="2" width="3.5" height="12" rx="1" fill="currentColor" />
                    <rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="currentColor" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                    <path d="M4 2.5v11a1 1 0 0 0 1.5.86l9-5.5a1 1 0 0 0 0-1.72l-9-5.5A1 1 0 0 0 4 2.5Z" fill="currentColor" />
                  </svg>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
