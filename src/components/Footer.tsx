import { profile } from "@/data/resume";

export default function Footer() {
  return (
    <footer className="wrap foot mono">
      <span>
        {profile.name} · Freelance · {new Date().getFullYear()}
      </span>
      <nav className="foot__links" aria-label="Elsewhere">
        {profile.links.map((l) => (
          <a key={l.label} href={l.href} data-cursor="Open" rel="noreferrer noopener" target="_blank">
            {l.label}
          </a>
        ))}
        <a href={`mailto:${profile.email}`} data-cursor="Email">
          Email
        </a>
      </nav>
    </footer>
  );
}
