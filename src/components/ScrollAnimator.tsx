"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR = ".reveal, .reveal-left, .reveal-right, .reveal-scale";

export default function ScrollAnimator() {
  const pathname = usePathname();

  // Runs once: global body class + scroll-progress bar, independent of route.
  useEffect(() => {
    document.body.classList.add("anim");

    let ticking = false;
    const updateProgress = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      doc.style.setProperty("--scroll-progress", String(pct));
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      document.body.classList.remove("anim");
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Re-runs on every route change: this component lives in the root layout and
  // never unmounts, but each client-side navigation swaps in fresh .reveal
  // elements that this observer has never seen and must (re-)scan for.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      if (!el.classList.contains("in")) io.observe(el);
    });

    // Safety net: never leave content permanently hidden if the observer misses it.
    const failsafe = setTimeout(() => {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        if (el.classList.contains("in")) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("in");
      });
    }, 3000);

    return () => {
      io.disconnect();
      clearTimeout(failsafe);
    };
  }, [pathname]);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress-bar" />
    </div>
  );
}
