"use client";

import TransitionLink from "@/components/TransitionLink";
import ThemeToggle from "@/components/ThemeToggle";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/resume", label: "Résumé" },
];

/**
 * Sits in difference blend mode so it stays legible over the hero canvas,
 * the gallery and the light theme without needing its own background.
 */
export default function Nav() {
  return (
    <header className="nav">
      <TransitionLink href="/" className="nav__brand mono" cursorLabel="Home">
        Harshit Devia
      </TransitionLink>

      <nav className="nav__links" aria-label="Primary">
        {LINKS.map((l) => (
          <TransitionLink key={l.href} href={l.href} className="mono nav__link" cursorLabel="Go">
            {l.label}
          </TransitionLink>
        ))}
        <a className="mono nav__link" href="#contact" data-cursor="Go">
          Contact
        </a>
      </nav>

      <ThemeToggle />
    </header>
  );
}
