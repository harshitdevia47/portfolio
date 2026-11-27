"use client";

import { useCallback, useEffect, useRef, type ElementType } from "react";

const GLYPHS = "█▓▒░/\\<>*#@$%&+=";

/**
 * Decodes its text through random glyphs — once when it scrolls into view,
 * and again on hover. Resolves instantly under reduced motion.
 */
export default function Scramble({
  text,
  as: Tag = "span",
  className = "",
  duration = 22,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const busy = useRef(false);

  const run = useCallback(() => {
    const el = ref.current;
    if (!el || busy.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = text;
      return;
    }

    busy.current = true;
    let frame = 0;

    const timer = window.setInterval(() => {
      frame += 1;
      const reveal = Math.floor(text.length * (frame / duration));
      let out = "";
      for (let i = 0; i < text.length; i += 1) {
        const ch = text[i];
        out += i < reveal || ch === " " || ch === "." ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      el.textContent = out;

      if (frame >= duration) {
        window.clearInterval(timer);
        el.textContent = text;
        busy.current = false;
      }
    }, 34);
  }, [text, duration]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          run();
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [run]);

  return (
    <Tag ref={ref} className={className} onPointerEnter={run}>
      {text}
    </Tag>
  );
}
