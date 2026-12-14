# Rutik Narute — SRE portfolio

**Live site: [rutiksre.vercel.app](https://rutiksre.vercel.app)**

A single-page portfolio for Site Reliability Engineering roles, built with Next.js 16, React 19, Tailwind CSS v4, Motion and Lenis.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build: `npm run build && npm start`. Checks: `npm run typecheck` and `npm run lint`.

## Change the content

All copy lives in [`src/content/site.ts`](src/content/site.ts): hero, overview, experience, projects and contact. Components only render it, so updating the site after a resume change means editing that one file. Keep entries short; the resume PDF carries the full detail.

- `**text**` inside an experience bullet renders as a highlighted phrase.
- `visibleBullets` on a role controls how many bullets show before "Show more".
- The downloadable resume is [`public/rutik-narute-resume.pdf`](public/rutik-narute-resume.pdf). Replace the file to update it.

## Colours

The palette lives at the top of [`src/app/globals.css`](src/app/globals.css) (`@theme`): warm graphite surfaces, bone text, one signal-orange accent (`--color-signal`), amber/red used only for warnings and failures, and a dot-grid page background (`--dot-gap`). Change a value there and the whole site follows.

## Deploy

Deployed on Vercel. Every push to `main` deploys to production automatically. If you add a custom domain, set `NEXT_PUBLIC_SITE_URL` to it so link previews on LinkedIn and elsewhere use that domain.

## What's on the page

| Section | Notes |
| --- | --- |
| Hero | Name and role with a magnetic Resume button over a cursor-lit grid. The console types your career as `kubectl` pods; its uptime, frame rate, first paint and heartbeat are measured live from the visitor's own session. |
| Overview | About, current role and education in cards with a cursor spotlight. |
| Experience | Release-history timeline whose rail fills as you scroll. |
| Projects | Cards that stack as you scroll (on screens at least 1024 × 760), with custom visuals for ATSift and Orin. |
| Contact | Copy-to-clipboard email and links, closed by a large faded wordmark. |

Also: a ⌘K / Ctrl+K command menu (keyboard shortcut only), a scroll progress bar, a 404 page, a generated share image and JSON-LD for search engines. Motion respects `prefers-reduced-motion`.

## Structure

```
src/
  app/            layout, page, 404, share image, icon, global styles
  content/        site.ts, the single source of copy
  components/
    sections/     hero, status console, overview, experience, projects, contact
    visuals/      ATSift and Orin project visuals
    command/      ⌘K menu and toasts
    layout/       navbar, footer, scroll progress
    ui/           reveal, split heading, magnetic, spotlight, icons
  hooks/          media query, active section
  lib/            motion easing, helpers
```
