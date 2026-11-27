# Harshit Devia — freelance portfolio

Dark, motion-led portfolio built on the "Horizon" direction: preloader reveal,
custom cursor, particle hero, and a scroll-driven 3D work gallery.

## Running it

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # eslint
npx tsc --noEmit # type-check
```

## Where things live

| Path | What it is |
|---|---|
| `src/app/globals.css` | Every colour token, both themes, and all component styles |
| `src/data/resume.ts` | Single source of truth for the résumé, capabilities and skill graph |
| `src/content/projects/*.mdx` | One file per case study; frontmatter drives the cards |
| `src/lib/projects.ts` | Reads and sorts the MDX files |
| `src/components/Gallery3D.tsx` | The scroll-driven perspective gallery |
| `src/components/Curtain.tsx` | Page-transition curtain and `useCurtain()` |
| `public/resume/…pdf` | **Placeholder** — replace with the real export |

## Adding a project

Drop a new `.mdx` file into `src/content/projects/`:

```yaml
---
title: Project name
year: "2026"
order: 5            # controls position everywhere
role: Design · Build
stack: Next.js
time: 4 weeks
summary: One sentence that appears on the card.
plate: linear-gradient(150deg,#16362b,#080907 70%)
selfInitiated: true
---
```

The body is Markdown. It appears on `/work/[slug]`, and the frontmatter feeds
the home gallery, the archive board and the résumé page automatically.

## Still to do

1. Replace `public/resume/harshit-devia-resume.pdf` with the real file
2. Swap the four placeholder case studies for real projects, with live and repo links
3. Fill in the GitHub and LinkedIn URLs in `src/data/resume.ts`
4. Point `SITE` in `src/app/layout.tsx`, `sitemap.ts` and `robots.ts` at the real domain
5. Add Open Graph images

## Design constraints worth keeping

- Every colour comes from the tokens at the top of `globals.css`. No raw hex in components.
- Every animation has a `prefers-reduced-motion` path; the gallery degrades to a snap-scrolling row.
- The custom cursor only takes over on fine pointers, and `<noscript>` unhides everything.
- Projects are labelled self-initiated. No invented client logos, metrics or testimonials.
