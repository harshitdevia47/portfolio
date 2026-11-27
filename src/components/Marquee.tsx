"use client";

import { useEffect, useRef } from "react";

const WORDS = ["React", "Node", "Express", "Mongo"];

/**
 * Scrolling strip whose speed, direction and skew respond to how fast the
 * page is being scrolled. Scroll up and it runs backwards.
 */
export default function Marquee({ offset = 0 }: { offset?: number }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let x = 0;
    let last = window.scrollY;
    let vel = 0;
    let frame = 0;

    const loop = () => {
      const delta = window.scrollY - last;
      last = window.scrollY;
      vel += (delta - vel) * 0.2;

      x -= 1.1 + vel * 0.28;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        if (x <= -half) x += half;
        if (x > 0) x -= half;
      }

      const skew = Math.max(-6, Math.min(6, -vel * 0.14));
      el.style.transform = `translateX(${x.toFixed(1)}px) skewX(${skew.toFixed(2)}deg)`;
      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  const items = Array.from({ length: 20 }, (_, i) => {
    const word = WORDS[(i + offset) % WORDS.length];
    return { word, accent: (i + offset) % 2 === 1, key: i };
  });

  return (
    <div className="strip" aria-hidden="true">
      <div className="strip__track" ref={track}>
        {[0, 1].map((copy) => (
          <div className="strip__set" key={copy}>
            {items.map((it) => (
              <span key={`${copy}-${it.key}`} className="strip__group">
                <span className={it.accent ? "strip__word strip__word--acc" : "strip__word"}>
                  {it.word.toUpperCase()}
                </span>
                <span className="strip__sep">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
