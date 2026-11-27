import Preloader from "@/components/Preloader";
import HeroField from "@/components/HeroField";
import HeroTitle from "@/components/HeroTitle";
import MagneticButton from "@/components/MagneticButton";
import Marquee from "@/components/Marquee";
import Gallery3D from "@/components/Gallery3D";
import SkillMap from "@/components/SkillMap";
import Reveal from "@/components/Reveal";
import Scramble from "@/components/Scramble";
import TransitionLink from "@/components/TransitionLink";
import WhatsAppButton from "@/components/WhatsAppButton";
import Image from "next/image";
import { getAllProjects, toMeta } from "@/lib/projects";
import { capabilities, profile, resume, summary } from "@/data/resume";

export default function Home() {
  const projects = getAllProjects().map(toMeta);
  const employer = projects.filter((p) => !p.selfInitiated).length;

  return (
    <>
      <Preloader name={profile.name} />

      <section className="hero">
        <HeroField />
        <div className="hero__vig" aria-hidden="true" />

        <div className="wrap hero__in">
          <p className="hero__kicker mono">
            <span>{profile.role}</span>
            <span>{profile.location}</span>
            <span className="hero__seeking">{profile.seeking}</span>
          </p>

          <HeroTitle
            lines={[{ text: "Front-end." }, { text: "Full-stack." }, { text: "Shipped.", accent: true }]}
          />

          <div className="hero__foot">
            <p className="hero__lead">
              I build production React interfaces — and the Node and Python services behind them.
              Most of my work sits where the front end meets hard data: trained classifiers, OCR
              output, NLP translation, retrieval pipelines, and the dashboards that make them
              usable.
            </p>

            <div className="hero__btns">
              <MagneticButton href="#work" cursorLabel="Scroll">
                See the work
              </MagneticButton>
              <MagneticButton href={profile.pdf} className="btn--ghost" cursorLabel="PDF">
                Download résumé
              </MagneticButton>
            </div>
          </div>
        </div>

        <span className="hero__cue mono" aria-hidden="true">
          Scroll
        </span>
      </section>

      <Marquee />

      <section className="wrap section" id="work">
        <Reveal>
          <div className="section__head">
            <Scramble as="h2" text="Selected Work" className="display section__title" />
            <span className="mono">
              {employer} shipped at work · {projects.length - employer} personal · 2023—2026
            </span>
          </div>
        </Reveal>
      </section>

      <Gallery3D projects={projects} />

      <section className="wrap section" id="practice">
        <Reveal>
          <div className="section__head">
            <Scramble as="h2" text="What I Do" className="display section__title" />
            <span className="mono">React · Node · the data in between</span>
          </div>
        </Reveal>

        <Reveal>
          <div className="trio">
            {capabilities.map((c) => (
              <article className="cell" key={c.id}>
                <span className="mono cell__idx">
                  {c.index} — {c.id}
                </span>
                <h3 className="display cell__title">{c.title}</h3>
                <p className="cell__body">{c.body}</p>
                <ul className="cell__list">
                  {c.items.map((item) => (
                    <li key={item} className="mono">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="skillmap__frame">
            <span className="mono skillmap__label">Drag a node — the three pull on each other</span>
            <SkillMap />
          </div>
        </Reveal>
      </section>

      <Marquee offset={1} />

      <section className="wrap section" id="about">
        <div className="about">
          <Reveal className="about__prose">
            <div className="section__head">
              <Scramble as="h2" text="About" className="display section__title" />
            </div>
            {profile.photo ? (
              <Image
                className="about__photo"
                src={profile.photo}
                alt={`${profile.name}, ${profile.role}`}
                width={720}
                height={720}
                priority={false}
              />
            ) : null}
            <p className="about__lead">{summary.lead}</p>
            <p>{summary.body}</p>
            <p>
              Front-end developer at a product company in Bengaluru since April 2024, taking an MCA
              in Data Analytics at Jain University alongside it, and shipping WealthAI — a deployed
              finance platform with its own Python ML service — independently.
            </p>
          </Reveal>

          <Reveal>
            <aside className="card">
              <h3 className="display card__title">Résumé</h3>
              {resume.facts.map((f) => (
                <div className="card__line" key={f.label}>
                  <span className="mono">{f.label}</span>
                  <span>{f.value}</span>
                </div>
              ))}
              <MagneticButton href={profile.pdf} cursorLabel="PDF">
                Download PDF ↓
              </MagneticButton>
              <TransitionLink href="/resume" className="btn btn--ghost" cursorLabel="Read">
                Read on the page →
              </TransitionLink>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className="wrap outro" id="contact">
        <span className="mono">Start here</span>
        <p className="outro__mail">
          <a className="display" href={`mailto:${profile.email}`} data-cursor="Email">
            {profile.email}
          </a>
        </p>
        <p className="outro__note mono">
          Tell me what you are building and what the front end has to do. I reply within a day.
        </p>
        <div className="outro__actions">
          <WhatsAppButton />
        </div>
      </section>
    </>
  );
}
