"use client";

import { useEffect, useRef } from "react";
import { skillGraph } from "@/data/resume";

type Node = {
  id: string;
  label: string;
  hub: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

/**
 * Module 16 — the three disciplines as a physics graph with their tools
 * hanging off them. Nodes repel, links pull, and any node can be grabbed and
 * thrown. Under reduced motion the layout settles once and stops.
 *
 * Decorative: the same information is in the capability list above it.
 */
export default function SkillMap() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const nodes: Node[] = [
      ...skillGraph.hubs.map((h) => ({ ...h, hub: true, x: 0, y: 0, vx: 0, vy: 0 })),
      ...skillGraph.leaves.map((l) => ({ id: l.id, label: l.label, hub: false, x: 0, y: 0, vx: 0, vy: 0 })),
    ];

    const byId = new Map(nodes.map((n) => [n.id, n]));
    const links: [string, string][] = [
      ...skillGraph.leaves.map((l) => [l.id, l.parent] as [string, string]),
      ["design", "build"],
      ["build", "measure"],
      ["measure", "design"],
    ];

    let w = 0;
    let h = 0;
    let frame = 0;
    let dragging: Node | null = null;
    let settled = 0;

    const css = (name: string, fallback: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      if (!w || !h) return;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes.forEach((n, i) => {
        const angle = (i / nodes.length) * Math.PI * 2;
        n.x = w / 2 + Math.cos(angle) * (n.hub ? 90 : Math.min(220, w * 0.3));
        n.y = h / 2 + Math.sin(angle) * (n.hub ? 60 : Math.min(140, h * 0.34));
        n.vx = 0;
        n.vy = 0;
      });
      settled = 0;
    };

    const pick = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      let best: Node | null = null;
      let bestDist = Infinity;
      for (const n of nodes) {
        const d = (n.x - mx) ** 2 + (n.y - my) ** 2;
        if (d < bestDist) {
          bestDist = d;
          best = n;
        }
      }
      return bestDist < 3600 ? best : null;
    };

    const onDown = (e: PointerEvent) => {
      const node = pick(e);
      if (!node) return;
      dragging = node;
      cv.setPointerCapture(e.pointerId);
      cv.dataset.grabbing = "true";
      settled = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const r = cv.getBoundingClientRect();
      dragging.x = e.clientX - r.left;
      dragging.y = e.clientY - r.top;
      dragging.vx = 0;
      dragging.vy = 0;
    };

    const onUp = () => {
      dragging = null;
      cv.dataset.grabbing = "false";
    };

    const step = () => {
      if (w && h && (!reduced || settled < 220)) {
        settled += 1;

        for (const a of nodes) {
          for (const b of nodes) {
            if (a === b) continue;
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const d2 = dx * dx + dy * dy || 1;
            if (d2 < 26000) {
              const f = (900 / d2) * 0.02;
              a.vx += dx * f;
              a.vy += dy * f;
            }
          }
        }

        for (const [from, to] of links) {
          const a = byId.get(from);
          const b = byId.get(to);
          if (!a || !b) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          const rest = a.hub && b.hub ? 190 : 118;
          const f = (d - rest) * 0.006;
          a.vx += (dx / d) * f;
          a.vy += (dy / d) * f;
          b.vx -= (dx / d) * f;
          b.vy -= (dy / d) * f;
        }

        for (const n of nodes) {
          n.vx += (w / 2 - n.x) * 0.0009;
          n.vy += (h / 2 - n.y) * 0.0013;
          if (n !== dragging) {
            n.vx *= 0.86;
            n.vy *= 0.86;
            n.x += n.vx;
            n.y += n.vy;
          }
          n.x = Math.max(46, Math.min(w - 46, n.x));
          n.y = Math.max(26, Math.min(h - 26, n.y));
        }
      }

      if (w && h) {
        const acc = css("--acc", "#c6ff4f");
        const ink = css("--ink", "#f0efea");
        const panel = css("--panel-2", "#141711");

        ctx.clearRect(0, 0, w, h);

        for (const [from, to] of links) {
          const a = byId.get(from);
          const b = byId.get(to);
          if (!a || !b) continue;
          const spine = a.hub && b.hub;
          ctx.strokeStyle = spine ? acc : ink;
          ctx.globalAlpha = spine ? 0.32 : 0.14;
          ctx.lineWidth = spine ? 1.4 : 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        ctx.globalAlpha = 1;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        for (const n of nodes) {
          ctx.font = n.hub ? "800 13px Helvetica, Arial, sans-serif" : "500 11px Helvetica, Arial, sans-serif";
          const bw = ctx.measureText(n.label).width + (n.hub ? 26 : 18);
          const bh = n.hub ? 30 : 24;

          ctx.fillStyle = n.hub ? acc : panel;
          ctx.globalAlpha = n.hub ? 0.16 : 0.95;
          ctx.fillRect(n.x - bw / 2, n.y - bh / 2, bw, bh);

          ctx.globalAlpha = n.hub ? 0.75 : 0.2;
          ctx.strokeStyle = n.hub ? acc : ink;
          ctx.lineWidth = 1;
          ctx.strokeRect(n.x - bw / 2, n.y - bh / 2, bw, bh);

          ctx.globalAlpha = n.hub ? 1 : 0.86;
          ctx.fillStyle = n.hub ? acc : ink;
          ctx.fillText(n.label, n.x, n.y + 0.5);
        }

        ctx.globalAlpha = 1;
      }

      frame = requestAnimationFrame(step);
    };

    layout();
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerup", onUp);
    cv.addEventListener("pointercancel", onUp);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layout, 180);
    };
    window.addEventListener("resize", onResize);

    frame = requestAnimationFrame(step);

    return () => {
      clearTimeout(resizeTimer);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      cv.removeEventListener("pointerdown", onDown);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerup", onUp);
      cv.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return <canvas ref={ref} className="skillmap" data-grabbing="false" aria-hidden="true" />;
}
