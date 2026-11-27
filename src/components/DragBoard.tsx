"use client";

import { useEffect, useRef } from "react";
import type { ProjectMeta } from "@/lib/projects";
import { useCurtain } from "@/components/Curtain";

/**
 * Module 03 — the archive as a draggable board with momentum and friction.
 * Grab anywhere and throw it. A press that barely moves counts as a click and
 * opens the case study, so the tiles stay real links.
 *
 * The list underneath this board is the accessible path to the same routes.
 */
export default function DragBoard({ projects }: { projects: ProjectMeta[] }) {
  const box = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const { navigate } = useCurtain();

  useEffect(() => {
    const boxEl = box.current;
    const planeEl = plane.current;
    if (!boxEl || !planeEl) return;

    let px = -160;
    let py = -80;
    let tx = px;
    let ty = py;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let moved = 0;
    let sx = 0;
    let sy = 0;
    let ox = 0;
    let oy = 0;
    let frame = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      boxEl.dataset.grabbing = "true";
      boxEl.setPointerCapture(e.pointerId);
      sx = e.clientX;
      sy = e.clientY;
      ox = tx;
      oy = ty;
      vx = 0;
      vy = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const nx = ox + (e.clientX - sx);
      const ny = oy + (e.clientY - sy);
      moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy));
      vx = nx - tx;
      vy = ny - ty;
      tx = nx;
      ty = ny;
    };

    const onUp = (e: PointerEvent) => {
      dragging = false;
      boxEl.dataset.grabbing = "false";

      if (moved < 6) {
        const tile = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-href]");
        if (tile?.dataset.href) navigate(tile.dataset.href);
      }
    };

    const loop = () => {
      if (!dragging) {
        vx *= 0.93;
        vy *= 0.93;
        if (Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05) {
          tx += vx;
          ty += vy;
        }
      }
      px += (tx - px) * 0.16;
      py += (ty - py) * 0.16;
      planeEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    boxEl.addEventListener("pointerdown", onDown);
    boxEl.addEventListener("pointermove", onMove);
    boxEl.addEventListener("pointerup", onUp);
    boxEl.addEventListener("pointercancel", onUp);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      boxEl.removeEventListener("pointerdown", onDown);
      boxEl.removeEventListener("pointermove", onMove);
      boxEl.removeEventListener("pointerup", onUp);
      boxEl.removeEventListener("pointercancel", onUp);
    };
  }, [navigate]);

  /** Three rows of tiles, offset every other row, repeating the archive. */
  const tiles = Array.from({ length: 12 }, (_, i) => {
    const project = projects[i % projects.length];
    const row = Math.floor(i / 4);
    const col = i % 4;
    return {
      key: i,
      project,
      x: col * 250 + (row % 2 ? 70 : 0),
      y: row * 180,
    };
  });

  return (
    <div className="board" ref={box} data-grabbing="false" data-cursor="Drag">
      <div className="board__plane" ref={plane}>
        {tiles.map((t) => (
          <div
            className="board__tile"
            key={t.key}
            data-href={`/work/${t.project.slug}`}
            style={{ left: t.x, top: t.y, background: t.project.plate }}
          >
            <span className="mono">
              {t.project.year} · {t.project.role}
            </span>
            <b className="display">{t.project.title}</b>
          </div>
        ))}
      </div>
      <div className="board__fade" aria-hidden="true" />
    </div>
  );
}
