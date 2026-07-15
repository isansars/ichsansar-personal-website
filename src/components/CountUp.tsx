"use client";

import { useEffect, useRef, useState } from "react";

function parseValue(raw: string) {
  const match = raw.match(/^([+\-−]?)([\d.]+)(.*)$/);
  if (!match) return null;
  const [, sign, number, suffix] = match;
  const decimals = number.includes(".") ? number.split(".")[1].length : 0;
  return { sign, target: parseFloat(number), decimals, suffix };
}

export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseValue(value);
    const el = ref.current;
    if (!parsed || !el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let done = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !done) {
            done = true;
            io.disconnect();
            const duration = 1300;
            const start = performance.now();
            const ease = (t: number) => 1 - Math.pow(1 - t, 3);
            const step = (now: number) => {
              const t = Math.min(1, (now - start) / duration);
              const current = parsed.target * ease(t);
              setDisplay(
                `${parsed.sign}${current.toFixed(parsed.decimals)}${parsed.suffix}`
              );
              if (t < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return <span ref={ref}>{display}</span>;
}
