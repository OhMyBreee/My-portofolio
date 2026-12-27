# CLAUDE.md

Guidance for Claude Code (claude.ai/code) in this repository.

## Overview

Bryan Santosa's personal portfolio: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, deployed on Vercel. There is no test suite.

**Goal:** someone hiring for a junior machine learning role understands within 30 seconds what Bryan builds, sees his three strongest projects with evidence, and can contact him, including on a phone.

## Read first when working on

- Copy, facts, links, projects or pictures: `docs/content-facts.md`
- The `/hobbies` page: `docs/hobbies.md`, then the section file: `docs/audio.md`, `docs/anime.md`, `docs/badminton.md` or `docs/slice-of-life.md`
- Animations: `docs/motion.md`

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npm run build`: production build, also type-checks. Do not run it while the dev server is running; both write to `.next/`.
- `npm run lint`: ESLint

## Architecture

- **Content is data.** Copy, links and projects live in typed files in `src/content/` (`site.ts`, `projects.ts`, `experience.ts`, `hobbies.ts`). Change content there, not in components.
- **Home page:** `src/app/page.tsx` stacks the server components in `src/components/sections/`. Section ids: `#projects`, `#experience`, `#research`, `#skills`, `#more-projects`, `#about`, `#contact`.
- **Case studies:** `src/app/projects/[slug]/page.tsx` is statically generated from `featuredProjects`. `params` is a promise. Absent optional fields are not rendered. `sitemap.ts` reads the same array.
- **Layout:** `src/app/layout.tsx` renders the navbar, skip link, footer and site-wide motion helpers. Pages other than home build their metadata with `pageMetadata()` from `src/lib/metadata.ts`, so link previews match the page.
- **Hero:** a giant name behind the cut-out photo `profile-cutout.png`, with a masked grid and pointer spotlight (`.hero-*` in `globals.css`). Stacked on small screens, overlapping from `lg`.
- **`ProjectVisual`** shows an image, or an HTML step diagram (`kind: "pipeline"`) when there is no suitable picture. On case study pages the diagram is `PipelineExplorer`, where each step opens its detail.
- **Shared UI:** `src/components/ui/primitives.tsx` (`Container`, `Section`, `TextLink`, `Tags`, `buttonStyles`).
- `@/*` maps to `src/*`. Pictures go in `public/images/`; the CV path is `site.cv`.

## Styling

- Tailwind v4 is configured in `src/app/globals.css`; there is no `tailwind.config`. Merge classes with `cn()` from `src/lib/utils.ts`.
- Near-black background, white text. Orange only for links, buttons and small accents.
- Body text is Geist. Display titles use Archivo (`font-display`), widened or condensed with `font-stretch-[…]`.
- One container width (`max-w-5xl`), one radius (`rounded-lg`), 44px tap targets (`min-h-11`), body text at least 16px, WCAG AA contrast.
- One `h1` per page, headings in order, no repeated ids, visible focus, no sideways scrolling from 360px up.

## Rules

- Never invent facts about Bryan or his projects. Leave out what is not verified.
- Edit only this repository. Do not change Bryan's other repositories or his GitHub, Vercel, LinkedIn or Canva settings.
- Do not push, merge or deploy unless Bryan asks.
- Do not add a CMS, database, login, analytics, contact form backend or blog. Avoid new packages; explain any you add.
- Do not delete Bryan's photos, CV files or project images, even unused ones.
- Keep pages as server components; use `"use client"` only for interaction.
