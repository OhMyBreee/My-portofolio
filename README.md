# Bryan Santosa — portfolio

My personal portfolio site: featured machine learning projects with case studies, experience, research, skills and contact links. Built with Next.js (App Router), React, TypeScript and Tailwind CSS, deployed on Vercel.

Live: https://my-portofolio-kcp8.vercel.app

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # production build
npm start        # serve the production build
```

## Edit content

All text and links live in `src/content/`. You don't need to touch layout code.

| File | What it holds |
|---|---|
| `src/content/site.ts` | Name, headline, photo, CV path, contact links, about text, education, skills |
| `src/content/projects.ts` | Featured projects (with case studies) and the "More projects" list |
| `src/content/experience.ts` | Internships, mentoring, research |

### Add a project

- **Featured project with a case study page:** add an entry to `featuredProjects` in `src/content/projects.ts`. Give it a unique `slug`. The page `/projects/<slug>` is generated automatically. Case study fields (`problem`, `role`, `approach`, `result`, `limitations`, `credits`) are optional; any you leave out are not shown.
- **Smaller project:** add an entry to `moreProjects`. `link` is optional.

### Add a picture

1. Put the file in `public/images/` (`.jpg`, `.png` or `.webp`).
2. Reference it from the content file as `/images/<file-name>`, with its `width`, `height` and an `alt` text that describes what the picture shows.
   - For a featured project, set `visual` to `{ kind: "image", src, alt, width, height }`. Add `light: true` for a logo that needs a light background.
   - Without a picture, use `{ kind: "pipeline", steps: [{ label, detail }], label }` to draw a step diagram instead. Visitors can open each step's `detail` on the case study page.

### Replace the CV

Put the new PDF in `public/` and update `cv` in `src/content/site.ts`.
