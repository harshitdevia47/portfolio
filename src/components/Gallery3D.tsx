"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectMeta } from "@/lib/projects";
import TransitionLink from "@/components/TransitionLink";

/**
 * The signature section. Vertical scroll through a tall pinned block drives a
 * horizontal track sideways; each card then rotates on Y, scales and pushes
 * back in Z according to how far it sits from the centre of the screen, so the
 * row reads as a carousel in real perspective rather than a flat strip.
 *
 * ScrollTrigger supplies progress (it shares a ticker with Lenis, so the two
 * never disagree); a separate rAF loop eases the track toward that target,
 * which is where the weight in the motion comes from.
 */
export default function Gallery3D({ projects }: { projects: ProjectMeta[] }) {
  const section = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const sectionEl = section.current;
    const trackEl = track.current;
    if (!sectionEl || !trackEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const progress = { value: 0 };
    let current = 0;
    let velocity = 0;
    let frame = 0;

    const trigger = ScrollTrigger.create({
      trigger: sectionEl,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress.value = self.progress;
        setIndex(Math.min(projects.length - 1, Math.round(self.progress * (projects.length - 1))));
      },
      onToggle: (self) => setActive(self.isActive),
    });

    const cards = () => Array.from(trackEl.children) as HTMLElement[];

    const loop = () => {
      const travel = Math.max(0, trackEl.scrollWidth - window.innerWidth);
      const target = -progress.value * travel;

      current += (target - current) * (reduced ? 1 : 0.085);
      velocity += (target - current - velocity) * 0.1;

      trackEl.style.transform = `translate3d(${current.toFixed(1)}px,0,0)`;

      if (ghost.current) {
        const ghostTravel = Math.max(0, ghost.current.scrollWidth - window.innerWidth);
        ghost.current.style.transform = `translate3d(${(-progress.value * ghostTravel * 0.35).toFixed(1)}px,0,0)`;
      }

      const centre = window.innerWidth / 2;
      const skew = Math.max(-7, Math.min(7, velocity * 0.05));

      for (const card of cards()) {
        const rect = card.getBoundingClientRect();
        const offset = (rect.left + rect.width / 2 - centre) / window.innerWidth;
        const rotate = Math.max(-26, Math.min(26, -offset * 26));
        const scale = Math.max(0.82, 1 - Math.abs(offset) * 0.22);
        const z = -Math.abs(offset) * 260;

        card.style.transform = reduced
          ? ""
          : `translate3d(0,0,${z.toFixed(1)}px) rotateY(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)}) skewY(${(skew * 0.12).toFixed(2)}deg)`;
        card.style.opacity = reduced ? "1" : String(Math.max(0.35, 1 - Math.abs(offset) * 0.85));
      }

      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      trigger.kill();
    };
  }, [projects.length]);

  /** Keyboard users tab through the cards; bring the focused one to centre. */
  const focusCard = (i: number) => {
    const el = section.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const ratio = projects.length > 1 ? i / (projects.length - 1) : 0;
    window.scrollTo({
      top: el.offsetTop + total * ratio,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <>
      <section
        className="gallery"
        ref={section}
        style={{ height: `${(projects.length + 1) * 100}vh` }}
        aria-label="Selected work"
      >
        <div className="gallery__sticky" ref={sticky}>
          <div className="gallery__grid" aria-hidden="true" />
          <div className="gallery__ghost display" ref={ghost} aria-hidden="true">
            Selected Work — Selected Work — Selected Work —
          </div>

          <div className="gallery__track" ref={track}>
            {projects.map((p, i) => (
              <TransitionLink
                key={p.slug}
                href={`/work/${p.slug}`}
                className="slab"
                cursorLabel="View"
                onFocus={() => focusCard(i)}
              >
                <span className="slab__art" style={{ background: p.plate }} aria-hidden="true" />
                <span className="slab__scan" aria-hidden="true" />
                <span className="slab__top mono">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span>{p.year}</span>
                </span>
                <h3 className="slab__title display">{p.title}</h3>
                <p className="slab__summary">{p.summary}</p>
                <span className="slab__meta mono">
                  <span>
                    Role <b>{p.role}</b>
                  </span>
                  <span>
                    Stack <b>{p.stack}</b>
                  </span>
                  <span>
                    Time <b>{p.time}</b>
                  </span>
                </span>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      <div className="gallery__counter" data-on={active} aria-hidden="true">
        <span className="gallery__num mono">
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <span className="gallery__line">
          <i style={{ width: `${((index + 1) / projects.length) * 100}%` }} />
        </span>
      </div>
    </>
  );
}
