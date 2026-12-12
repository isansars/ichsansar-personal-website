"use client";

import { useEffect, useRef, useState } from "react";
import { asset, SITE } from "@/lib/config";
import { CITY_FILM } from "@/lib/film";
import styles from "./CityFilm.module.css";

/**
 * A full-width band of Jakarta footage between the hero and the story. The clip is muted and
 * loops; it only loads and plays while the band is on screen, never with reduced motion or
 * data saver on (the still poster shows instead), and the button pauses or plays it.
 */
export default function CityFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [stoppedByUser, setStoppedByUser] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!video || reduced || saveData || stoppedByUser) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) {
            const small = window.innerWidth < 760;
            video.src = asset(small ? CITY_FILM.small : CITY_FILM.large);
          }
          video.play().then(
            () => setPlaying(true),
            () => setPlaying(false),
          );
        } else {
          video.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [stoppedByUser]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.pause();
      setPlaying(false);
      setStoppedByUser(true);
    } else {
      if (!video.src) video.src = asset(window.innerWidth < 760 ? CITY_FILM.small : CITY_FILM.large);
      video.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
      setStoppedByUser(false);
    }
  };

  return (
    <section className={styles.band} aria-label="Jakarta" data-dark="">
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
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.content}>
        <div className={`label-quote ${styles.label}`}>{SITE.location}</div>
        <p className={`reveal ${styles.route}`}>
          Depok <span aria-hidden="true">→</span>
          <span className="sr-only">to</span> Bandung <span aria-hidden="true">→</span>
          <span className="sr-only">to</span> Gwangju <span aria-hidden="true">→</span>
          <span className="sr-only">to</span> Jakarta
        </p>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.toggle}
          onClick={toggle}
          aria-label={playing ? "Pause the background video" : "Play the background video"}
        >
          {playing ? (
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <rect x="3" y="2" width="3.5" height="12" rx="1" fill="currentColor" />
              <rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4 2.5v11a1 1 0 0 0 1.5.86l9-5.5a1 1 0 0 0 0-1.72l-9-5.5A1 1 0 0 0 4 2.5Z" fill="currentColor" />
            </svg>
          )}
        </button>
        <p className={styles.credit}>
          Footage:{" "}
          <a href={CITY_FILM.sourceUrl} target="_blank" rel="noreferrer">
            {CITY_FILM.author}
          </a>
          , {CITY_FILM.license}, via Wikimedia Commons
        </p>
      </div>
    </section>
  );
}
