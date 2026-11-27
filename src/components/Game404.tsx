"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Module 24 — the 404 page is playable. Move the pointer (or use the arrow
 * keys) to dodge falling blocks. Under reduced motion the canvas stays still
 * and the page reads as a normal 404 with the links below it.
 */
export default function Game404() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [state, setState] = useState("Move to start");

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Deferred so the effect body never sets state synchronously.
      const notice = setTimeout(() => setState("Motion reduced — use the links below"), 0);
      return () => clearTimeout(notice);
    }

    let w = 0;
    let h = 0;
    let frame = 0;
    let tick = 0;
    let px = 0.5;
    let alive = false;
    let started = false;
    let points = 0;
    let record = 0;
    let blocks: { x: number; y: number; w: number; s: number }[] = [];

    const css = (name: string, fallback: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      if (!w || !h) return;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const begin = () => {
      if (started) return;
      started = true;
      alive = true;
      setState("Dodge");
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      begin();
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        px = Math.max(0, px - 0.06);
        begin();
      }
      if (e.key === "ArrowRight") {
        px = Math.min(1, px + 0.06);
        begin();
      }
      if (e.key === "Enter" && !alive && started) restart();
    };

    const restart = () => {
      blocks = [];
      points = 0;
      setScore(0);
      alive = true;
      setState("Dodge");
    };

    const onDown = () => {
      if (!alive && started) restart();
      else begin();
    };

    const loop = () => {
      if (w && h) {
        tick += 1;
        const acc = css("--acc", "#c6ff4f");
        const ink = css("--ink", "#f0efea");

        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = ink;
        ctx.globalAlpha = 0.06;
        for (let g = 0; g < w; g += 44) {
          ctx.beginPath();
          ctx.moveTo(g, 0);
          ctx.lineTo(g, h);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        if (alive && tick % 26 === 0) {
          blocks.push({
            x: Math.random() * Math.max(10, w - 40),
            y: -30,
            w: 26 + Math.random() * 40,
            s: 2.4 + Math.random() * 1.9,
          });
        }

        const playerX = px * (w - 30) + 15;
        const playerY = h - 28;

        for (let i = blocks.length - 1; i >= 0; i -= 1) {
          const b = blocks[i];
          if (alive) b.y += b.s;

          ctx.fillStyle = ink;
          ctx.globalAlpha = 0.28;
          ctx.fillRect(b.x, b.y, b.w, 12);
          ctx.globalAlpha = 1;

          const hit =
            b.y + 12 > playerY - 9 && b.y < playerY + 9 && playerX + 9 > b.x && playerX - 9 < b.x + b.w;

          if (hit && alive) {
            alive = false;
            record = Math.max(record, points);
            setBest(record);
            setState("Hit — click or press Enter");
          }

          if (b.y > h + 20) {
            blocks.splice(i, 1);
            if (alive) {
              points += 1;
              setScore(points);
            }
          }
        }

        ctx.fillStyle = acc;
        ctx.globalAlpha = alive ? 1 : 0.35;
        ctx.fillRect(playerX - 9, playerY - 9, 18, 18);
        ctx.globalAlpha = 1;
      }
      frame = requestAnimationFrame(loop);
    };

    size();
    window.addEventListener("resize", size);
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
      window.removeEventListener("keydown", onKey);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div className="game">
      <canvas ref={ref} className="game__canvas" aria-hidden="true" />
      <div className="game__bar mono">
        <span>
          Score <b>{score}</b>
        </span>
        <span>
          Best <b>{best}</b>
        </span>
        <span>{state}</span>
      </div>
    </div>
  );
}
