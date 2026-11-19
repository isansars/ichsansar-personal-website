"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR = 'a, button, .btn, [role="button"], input, textarea, select';
const DARK_SELECTOR = "#aksene, #contact, [data-cursor-dark]";
const VIEW_SELECTOR = '[data-cursor="view"]';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    document.body.classList.add("custom-cursor-active");

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    const move = (e: MouseEvent) => {
      const t = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = t;
      ring.style.transform = t;
    };

    const setState = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const dark = !!el?.closest(DARK_SELECTOR);
      const viewEl = el?.closest(VIEW_SELECTOR);
      const interactive = !viewEl && !!el?.closest(INTERACTIVE_SELECTOR);

      ring.classList.toggle("onDark", dark);
      dot.classList.toggle("onDark", dark);
      ring.classList.toggle("interactive", interactive);
      ring.classList.toggle("photo", !!viewEl);
      dot.classList.toggle("hidden", interactive || !!viewEl);
      label.textContent = viewEl ? viewEl.getAttribute("data-cursor-label") || "View" : "";
    };

    const onOver = (e: MouseEvent) => setState(e.target);
    const onLeaveWindow = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };
    const onEnterWindow = () => {
      dot.style.opacity = "";
      ring.style.opacity = "";
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    document.documentElement.addEventListener("mouseenter", onEnterWindow);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      document.documentElement.removeEventListener("mouseenter", onEnterWindow);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-ring-label" />
      </div>
    </>
  );
}
