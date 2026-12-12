"use client";

import { asset } from "@/lib/config";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { ProjectShot } from "@/lib/projects";
import styles from "./ProjectGallery.module.css";

export default function ProjectGallery({ shots }: { shots: ProjectShot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastOpened = useRef(0);
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: number) => setOpen((i) => (i === null ? i : (i + dir + shots.length) % shots.length)),
    [shots.length]
  );

  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const thumbs = thumbRefs.current;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab" && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      document.body.style.paddingRight = "";
      thumbs[lastOpened.current]?.focus();
    };
  }, [isOpen, close, step]);

  const shot = open === null ? null : shots[open];

  return (
    <>
      {[false, true].map((portrait) => {
        const group = shots.map((s, i) => ({ s, i })).filter(({ s }) => Boolean(s.portrait) === portrait);
        if (!group.length) return null;
        return (
          <div key={String(portrait)} className={portrait ? styles.galleryPortrait : styles.gallery}>
            {group.map(({ s, i }) => (
              <button
                key={s.src}
                type="button"
                ref={(el) => {
                  thumbRefs.current[i] = el;
                }}
                className={`${styles.thumb} ${portrait ? styles.thumbPortrait : ""}`}
                onClick={() => {
                  lastOpened.current = i;
                  setOpen(i);
                }}
                data-cursor="view"
                data-cursor-label="Expand"
                aria-label={`Expand screenshot: ${s.caption}`}
              >
                <Image
                  src={asset(s.src)}
                  alt=""
                  width={portrait ? 390 : 1280}
                  height={portrait ? 844 : 800}
                  sizes={portrait ? "(max-width: 720px) 45vw, 170px" : "(max-width: 720px) 90vw, 360px"}
                />
                <span>{s.caption}</span>
              </button>
            ))}
          </div>
        );
      })}

      {shot &&
        createPortal(
          <div
            ref={overlayRef}
            className={styles.overlay}
            role="dialog"
            aria-modal="true"
            aria-label={shot.caption}
            data-cursor-dark
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            }}
          >
            <button ref={closeRef} type="button" className={styles.close} onClick={close} aria-label="Close">
              ×
            </button>

            {shots.length > 1 && (
              <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => step(-1)} aria-label="Previous screenshot">
                ‹
              </button>
            )}

            <figure key={shot.src} className={styles.figure}>
              <Image
                src={asset(shot.src)}
                alt={shot.caption}
                width={shot.portrait ? 390 : 1280}
                height={shot.portrait ? 844 : 800}
                sizes={shot.portrait ? "(max-width: 720px) 80vw, 420px" : "(max-width: 1400px) 92vw, 1280px"}
                className={styles.full}
                loading="eager"
              />
              <figcaption>
                <span>{shot.caption}</span>
                <span className={styles.count}>
                  {open! + 1} / {shots.length}
                </span>
              </figcaption>
            </figure>

            {shots.length > 1 && (
              <button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => step(1)} aria-label="Next screenshot">
                ›
              </button>
            )}
          </div>,
          document.body
        )}
    </>
  );
}
