import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/projects";

const SITE = "https://harshitdevia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: SITE, lastModified: now, priority: 1 },
    { url: `${SITE}/work`, lastModified: now, priority: 0.8 },
    { url: `${SITE}/resume`, lastModified: now, priority: 0.7 },
    ...getAllProjects().map((p) => ({
      url: `${SITE}/work/${p.slug}`,
      lastModified: now,
      priority: 0.6,
    })),
  ];
}
