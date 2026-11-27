import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import TransitionLink from "@/components/TransitionLink";
import { getAllProjects, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getAllProjects();
  const index = all.findIndex((p) => p.slug === project.slug);
  const next = all[(index + 1) % all.length];

  return (
    <article className="wrap page case">
      <TransitionLink href="/work" className="btn btn--ghost case__back" cursorLabel="Back">
        ← All work
      </TransitionLink>

      <p className="mono case__meta">
        {String(index + 1).padStart(2, "0")} — {project.year}
        {project.selfInitiated ? " · Self-initiated" : ""}
      </p>

      <h1 className="display case__title">{project.title}</h1>
      <p className="case__summary">{project.summary}</p>

      <div className="case__plate" style={{ background: project.plate }} aria-hidden="true" />

      <dl className="case__facts">
        <div>
          <dt className="mono">Role</dt>
          <dd>{project.role}</dd>
        </div>
        <div>
          <dt className="mono">Stack</dt>
          <dd>{project.stack}</dd>
        </div>
        <div>
          <dt className="mono">Time</dt>
          <dd>{project.time}</dd>
        </div>
      </dl>

      <div className="prose">
        <MDXRemote source={project.body} />
      </div>

      <TransitionLink href={`/work/${next.slug}`} className="case__next" cursorLabel="Next">
        <span className="mono">Next project</span>
        <span className="display case__next-title">{next.title}</span>
      </TransitionLink>
    </article>
  );
}
