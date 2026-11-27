import type { Metadata } from "next";
import MagneticButton from "@/components/MagneticButton";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  capabilities,
  certifications,
  education,
  experience,
  languages,
  profile,
  resume,
  summary,
} from "@/data/resume";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Harshit Devia — full-stack developer, React and MERN, Bengaluru. Front-end developer since April 2024.",
};

/**
 * Rendered from `src/data/resume.ts`, the same object that feeds the home page
 * and the JSON-LD, so the web and PDF versions cannot drift apart.
 */
export default function ResumePage() {
  const projects = getAllProjects();

  return (
    <div className="wrap page resume">
      <header className="resume__head">
        <div>
          <h1 className="display resume__name">{profile.name}</h1>
          <p className="mono resume__role">
            {profile.title} · {profile.location}
          </p>
          <p className="mono resume__seeking">{profile.seeking}</p>
        </div>
        <div className="resume__actions no-print">
          <MagneticButton href={profile.pdf} cursorLabel="PDF">
            Download PDF ↓
          </MagneticButton>
          <WhatsAppButton className="btn--ghost" label="WhatsApp" />
        </div>
      </header>

      <p className="resume__summary">{summary.lead}</p>
      <p className="resume__summary">{summary.body}</p>

      <section className="resume__block">
        <h2 className="mono resume__label">Details</h2>
        <dl className="resume__list">
          {resume.facts.map((f) => (
            <div key={f.label}>
              <dt className="mono">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
          <div>
            <dt className="mono">Languages</dt>
            <dd>{languages.join(" · ")}</dd>
          </div>
          <div>
            <dt className="mono">Contact</dt>
            <dd>
              <a href={`mailto:${profile.email}`} data-cursor="Email">
                {profile.email}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="resume__block">
        <h2 className="mono resume__label">Experience</h2>
        {experience.map((job) => (
          <article className="resume__job" key={job.company}>
            <header className="resume__job-head">
              <h3 className="resume__job-role">{job.role}</h3>
              <span className="mono">{job.period}</span>
            </header>
            <p className="mono resume__job-company">{job.company}</p>
            <ul className="resume__points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="mono resume__note">{job.note}</p>
          </article>
        ))}
      </section>

      <section className="resume__block">
        <h2 className="mono resume__label">Selected projects</h2>
        <dl className="resume__list">
          {projects.map((p) => (
            <div key={p.slug}>
              <dt className="mono">{p.year}</dt>
              <dd>
                <b>{p.title}</b> — {p.summary} <em>({p.stack})</em>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="resume__block">
        <h2 className="mono resume__label">Skills</h2>
        <dl className="resume__list">
          {resume.skills.map((s) => (
            <div key={s.group}>
              <dt className="mono">{s.group}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="resume__block">
        <h2 className="mono resume__label">Education</h2>
        <dl className="resume__list">
          {education.map((e) => (
            <div key={e.school}>
              <dt className="mono">{e.period}</dt>
              <dd>
                <b>{e.award}</b> — {e.school}
                <br />
                <span className="resume__sub">{e.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="resume__block">
        <h2 className="mono resume__label">Certifications</h2>
        <ul className="resume__points">
          {certifications.map((c) => (
            <li key={c.label}>
              {c.href ? (
                <a href={c.href} target="_blank" rel="noreferrer noopener" data-cursor="Verify">
                  {c.label} ↗
                </a>
              ) : (
                c.label
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="resume__block">
        <h2 className="mono resume__label">How I work</h2>
        <dl className="resume__list">
          {capabilities.map((c) => (
            <div key={c.id}>
              <dt className="mono">{c.id}</dt>
              <dd>{c.body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
