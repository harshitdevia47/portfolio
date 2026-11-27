"use client";

import { useCallback, useSyncExternalStore } from "react";

type Theme = "dark" | "light";

/** Minimal typing for the View Transitions API, which TS does not ship yet. */
type ViewTransitionDocument = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

const THEME_EVENT = "themechange";

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* private mode — the in-memory value is still correct for this session */
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

/**
 * The document element is the source of truth for the theme — an inline script
 * in the head sets it before paint — so this reads from the DOM through
 * useSyncExternalStore rather than keeping a second copy in React state.
 */
function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

const serverTheme = (): Theme => "dark";

/**
 * Theme morph (module 08): light arrives as a circle expanding from the
 * button rather than a hard flip. Uses the View Transitions API where
 * available and falls back to an instant swap everywhere else.
 */
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);

  const toggle = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const next: Theme = theme === "dark" ? "light" : "dark";
      const doc = document as ViewTransitionDocument;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!doc.startViewTransition || reduced) {
        apply(next);
        return;
      }

      const x = e.clientX;
      const y = e.clientY;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = doc.startViewTransition(() => apply(next));

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
          },
          {
            duration: 780,
            easing: "cubic-bezier(.76,0,.24,1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      });
    },
    [theme],
  );

  return (
    <button
      type="button"
      className="theme-toggle mono"
      onClick={toggle}
      data-cursor="Theme"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      <span className="theme-toggle__dot" aria-hidden="true" />
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
