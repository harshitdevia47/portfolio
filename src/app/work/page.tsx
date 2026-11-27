import type { Metadata } from "next";
import DragBoard from "@/components/DragBoard";
import TransitionLink from "@/components/TransitionLink";
import Reveal from "@/components/Reveal";
import Scramble from "@/components/Scramble";
import { getAllProjects, toMeta } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Self-initiated projects — design, front-end and analytics, end to end.",
};

export default function WorkPage() {
  const projects = getAllProjects().map(toMeta);

  return (
    <div className="wrap page">
      <div className="section__head">
        <Scramble as="h1" text="The Archive" className="display page__title" />
        <span className="mono">Drag the board · or use the list below</span>
      </div>

      <Reveal>
        <DragBoard projects={projects} />
      </Reveal>

      <ol className="archive" aria-label="All projects">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <TransitionLink href={`/work/${p.slug}`} className="archive__row" cursorLabel="Open">
              <span className="mono archive__no">{String(i + 1).padStart(2, "0")}</span>
              <span className="display archive__name">{p.title}</span>
              <span className="archive__sum">{p.summary}</span>
              <span className="mono archive__year">{p.year}</span>
            </TransitionLink>
          </li>
        ))}
      </ol>
    </div>
  );
}
