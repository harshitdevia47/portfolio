"use client";

import { useEffect, useRef } from "react";

/**
 * Splits each line into characters and lifts them in sequence once the
 * preloader has cleared. Text stays intact for screen readers via the
 * accessible label on the heading.
 */
export default function HeroTitle({ lines }: { lines: { text: string; accent?: boolean }[] }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const chars = Array.from(el.querySelectorAll<HTMLElement>(".hero__ch"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const play = () => {
      chars.forEach((ch, i) => {
        window.setTimeout(
          () => {
            ch.style.transform = "translateY(0)";
          },
          reduced ? 0 : 40 + i * 24,
        );
      });
    };

    if (window.__siteReady) {
      play();
      return;
    }

    window.addEventListener("site:ready", play, { once: true });
    return () => window.removeEventListener("site:ready", play);
  }, []);

  return (
    <h1
      ref={ref}
      className="hero__title display"
      aria-label={lines.map((l) => l.text).join(" ")}
    >
      {lines.map((line) => (
        <span
          className={line.accent ? "hero__line hero__line--acc" : "hero__line"}
          key={line.text}
          aria-hidden="true"
        >
          {line.text.split("").map((ch, i) => (
            <span className="hero__ch" key={`${line.text}-${i}`}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
