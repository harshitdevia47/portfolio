"use client";

import { useRef, type ReactNode } from "react";

/** Pulls toward the pointer, springs back on exit. */
export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  cursorLabel,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  cursorLabel?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transition = "";
    el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.32}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.5s cubic-bezier(.2,1.4,.4,1)";
    el.style.transform = "translate(0,0)";
  };

  const shared = {
    className: `btn ${className}`,
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    "data-cursor": cursorLabel ?? "",
  };

  if (href) {
    return (
      <a ref={ref as React.RefObject<HTMLAnchorElement>} href={href} {...shared}>
        {children}
      </a>
    );
  }

  return (
    <button ref={ref as React.RefObject<HTMLButtonElement>} type="button" onClick={onClick} {...shared}>
      {children}
    </button>
  );
}
