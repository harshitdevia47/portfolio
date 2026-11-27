"use client";

import { useEffect, useState } from "react";

/**
 * Counts to 100, then lifts like a curtain and fires `site:ready`, which is
 * what the hero letters wait for. Skipped instantly under reduced motion.
 */
export default function Preloader({ name }: { name: string }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const ready = () => {
      window.__siteReady = true;
      window.dispatchEvent(new Event("site:ready"));
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let value = 0;
    let timer: ReturnType<typeof setTimeout>;

    const skip = () => {
      setCount(100);
      setDone(true);
      setGone(true);
      ready();
    };

    const step = () => {
      value = Math.min(100, value + Math.random() * 9 + 3);
      setCount(Math.floor(value));

      if (value < 100) {
        timer = setTimeout(step, 70);
        return;
      }

      timer = setTimeout(() => {
        setDone(true);
        ready();
        timer = setTimeout(() => setGone(true), 1100);
      }, 360);
    };

    // Both paths start asynchronously so the effect body never sets state
    // synchronously, which would cascade an extra render on mount.
    timer = setTimeout(reduced ? skip : step, reduced ? 0 : 240);
    return () => clearTimeout(timer);
  }, []);

  if (gone) return null;

  return (
    <div className="preload" data-done={done} aria-hidden="true">
      <div className="preload__in">
        <div className="preload__who mono">
          <span>{name}</span>
          <span>Design · Build · Measure</span>
        </div>
        <div className="preload__count display">
          {count}
          <span className="preload__pct">%</span>
        </div>
        <div className="preload__bar">
          <i style={{ width: `${count}%` }} />
        </div>
      </div>
    </div>
  );
}
