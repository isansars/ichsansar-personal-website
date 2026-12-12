"use client";

import { useEffect, useState } from "react";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Whether scroll-pinned effects should run: motion allowed and, optionally, a wide enough screen. */
export function usePinEnabled(query = MOTION_OK) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const sync = () => setOn(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, [query]);
  return on;
}

/**
 * Calls onProgress(0..1) as a tall section scrolls past a sticky, screen-high child: 0 when the
 * section's top meets the top of the screen, 1 when its bottom meets the bottom. Runs once a frame.
 */
export function usePinProgress(
  ref: React.RefObject<HTMLElement | null>,
  enabled: boolean,
  onProgress: (p: number) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      onProgress(travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, enabled, onProgress]);
}
