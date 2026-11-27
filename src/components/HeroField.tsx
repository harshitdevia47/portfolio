"use client";

import { useEffect, useRef } from "react";

/**
 * Particle flow field behind the hero. Particles follow a noise-ish field and
 * flee the pointer within 180px, turning accent-coloured as they go.
 * Purely decorative — frozen under reduced motion.
 */
export default function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let frame = 0;
    let t = 0;
    let hx = -9999;
    let hy = -9999;
    let points: { x: number; y: number; s: number }[] = [];

    const accent = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--acc").trim() || "#c6ff4f";

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      if (!w || !h) return;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(620, Math.round((w * h) / 3600));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        s: 0.25 + Math.random() * 0.7,
      }));
      ctx.clearRect(0, 0, w, h);
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      hx = e.clientX - r.left;
      hy = e.clientY - r.top;
    };

    const loop = () => {
      if (w && h) {
        t += 0.0021;
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#080907";
        ctx.globalAlpha = 0.055;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;

        const acc = accent();

        for (const p of points) {
          const angle =
            Math.sin(p.x * 0.0026 + t) * 1.7 + Math.cos(p.y * 0.0031 - t * 0.8) * 1.7;
          let dx = Math.cos(angle) * p.s;
          let dy = Math.sin(angle) * p.s;

          const ex = p.x - hx;
          const ey = p.y - hy;
          const dist = Math.hypot(ex, ey);

          if (dist < 180) {
            const force = ((180 - dist) / 180) * 1.7;
            dx += (ex / (dist || 1)) * force;
            dy += (ey / (dist || 1)) * force;
            ctx.strokeStyle = acc;
            ctx.globalAlpha = 0.16 + p.s * 0.24;
          } else {
            ctx.strokeStyle = "rgb(150 170 150)";
            ctx.globalAlpha = 0.04 + p.s * 0.06;
          }

          ctx.lineWidth = p.s;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          p.x += dx;
          p.y += dy;
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
          ctx.globalAlpha = 1;

          if (p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20) {
            p.x = Math.random() * w;
            p.y = Math.random() * h;
          }
        }
      }
      frame = requestAnimationFrame(loop);
    };

    size();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(size, 180);
    };

    window.addEventListener("resize", onResize);
    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      frame = requestAnimationFrame(loop);
    }

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} className="hero__field" aria-hidden="true" />;
}
