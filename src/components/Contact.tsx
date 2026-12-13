"use client";

import { CITY_FILM } from "@/lib/film";
import styles from "./Contact.module.css";
import { SITE } from "@/lib/config";
import { burstConfetti } from "@/lib/confetti";

export default function Contact() {
  return (
    <div id="contact" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.badge}>chapter 05 — what&apos;s next</div>
        <h2 className={`reveal ${styles.heading}`}>
          Let&apos;s build the next chapter together. <span className={styles.wave}>👋</span>
        </h2>
        <p className={styles.lede}>
          Always up for a conversation about products where technology democratizes
          opportunity. The fastest way to
          reach me is email.
        </p>
        <div className={styles.actions}>
          <a href={`mailto:${SITE.email}`} className="btn btn-solid-accent">
            {SITE.email}
          </a>
          <a
            href={SITE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-cream"
          >
            LinkedIn — {SITE.linkedinHandle}
          </a>
          <a
            href={SITE.resumeUrl}
            download={SITE.resumeDownloadName}
            className="btn btn-outline-cream"
            onClick={(e) => burstConfetti(e.clientX, e.clientY)}
          >
            Download resume ↓
          </a>
        </div>
      </div>
      {/* The name, edge to edge: decoration only, the heading above carries the message. */}
      <div className={styles.wordmark} aria-hidden="true">
        <span className={`reveal ${styles.wordmarkText}`}>ichsan.</span>
      </div>
      <div className={styles.inner}>
        <div className={styles.footer}>
          <span>© 2026 {SITE.name}</span>
          <span>Depok → Bandung → Gwangju → Jakarta</span>
          {CITY_FILM.ready && (
            <span>
              Intro footage:{" "}
              <a className={styles.credit} href={CITY_FILM.sourceUrl} target="_blank" rel="noreferrer">
                {CITY_FILM.author}
              </a>
              , {CITY_FILM.license}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
