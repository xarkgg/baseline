# Review: publication index

This branch is a proposal, not the live site. `main` is untouched.

## What changes

The site stops being a marketing landing page and becomes an index of what we
publish: a numbered list of projects on the home page, a page per project, and
a small footer/header realignment around "Groundwork First".

| File | Change |
| --- | --- |
| `src/content.ts` | New. One catalogue for projects (slug, order, tagline, description, links, tags, kind, status, `featured`). |
| `src/home.tsx` | New. The numbered index home, replacing `App.tsx` at `/`. |
| `src/project.tsx` | New. `/project/:slug` page: title, preview, description, links, tags, next entry. |
| `src/main.tsx` | Router handles `/`, `/project/:slug`, `/work`, `/resources`, `/contact`, `/team`. |
| `src/publication.css` | New. Styles for the index and project pages. |
| `src/work.tsx` | Reads its projects from `content.ts` instead of keeping a duplicate list. |
| `src/components/SiteHeader.tsx` | Nav unchanged in substance. |
| `src/components/SiteFooter.tsx` | "© Baseline · Groundwork First" plus Work / Contact links. |

## Current state of the catalogue

`projects` is intentionally empty. The list is being curated by hand on what
is actually useful to another developer's work, not what is easiest to market.
Adding an entry is a single object in `src/content.ts`:

```ts
{
  slug: "example",
  order: 1,
  name: "Example",
  tagline: "One line.",
  description: "What it is and why it matters.",
  image: "/example.png",
  href: "https://example.com",
  repo: "https://github.com/...",  // optional
  tags: ["..."],
  kind: "Product",   // "Product" | "Tool" | "Experiment"
  status: "Live",
  featured: true,    // front index; otherwise archive only at /work
}
```

While the catalogue is empty, `/` and `/work` show an explicit empty state
rather than a broken list.

## Not in this branch

- `App.tsx` and the old landing page still exist on disk but are no longer
  routed. Removing them is a follow-up decision for the team.
- A hand-drawn sketch background (`sketch.html`, `src/components/HandDrawnBackground.*`)
  is paused and deliberately left untracked.

## Preview

```sh
git switch publication-index
npm ci
npm run dev
```

`npm run build` passes on this branch.

## Decision needed

1. Does the index shape (numbered list, one page per project) replace the
   landing page, or sit alongside it?
2. Which projects go on the front index once the list is curated?
