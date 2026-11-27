import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DIR = path.join(process.cwd(), "src", "content", "projects");

export type ProjectMeta = {
  slug: string;
  title: string;
  year: string;
  order: number;
  role: string;
  stack: string;
  time: string;
  summary: string;
  /** CSS gradient used as the card plate until real screenshots exist. */
  plate: string;
  live?: string;
  repo?: string;
  /** Every project here is self-initiated until paid work exists. */
  selfInitiated: boolean;
};

export type Project = ProjectMeta & { body: string };

function read(file: string): Project {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);

  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title ?? ""),
    year: String(data.year ?? ""),
    order: Number(data.order ?? 99),
    role: String(data.role ?? ""),
    stack: String(data.stack ?? ""),
    time: String(data.time ?? ""),
    summary: String(data.summary ?? ""),
    plate: String(data.plate ?? "linear-gradient(150deg,#16362b,#080907 70%)"),
    live: data.live ? String(data.live) : undefined,
    repo: data.repo ? String(data.repo) : undefined,
    selfInitiated: data.selfInitiated !== false,
    body: content,
  };
}

export function getAllProjects(): Project[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(read)
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

/** Client components only ever receive the metadata, never the file body. */
export function toMeta(p: Project): ProjectMeta {
  const { body: _body, ...meta } = p;
  void _body;
  return meta;
}
