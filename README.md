# Suprakash Ballav · Portfolio

Personal portfolio: featured projects with case studies, more projects, skills, about and contact.

**Live:** https://suprakash-portfolio.vercel.app

## Tech stack

React 19 · Vite · React Router (data router, lazy routes) · Tailwind CSS v4 · Vitest + React Testing Library · ESLint + Prettier · GitHub Actions CI · Vercel

## Features

- Content is data: projects, skills, profile and case studies live in `src/data/`
- Featured projects with a case-study page each (`/projects/:slug`), loaded only when opened
- "More projects" grid with filter chips, kept in the URL (`/?type=frontend`)
- Light and dark theme: follows the system setting, remembered in localStorage, no flash on load
- Header highlights the section you are reading (IntersectionObserver)
- Accessibility: skip link, landmarks, focus moved to new pages, visible focus rings, reduced-motion support, contrast checked in both themes (axe: no violations)
- Link previews for LinkedIn, WhatsApp and Slack (Open Graph image)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # 15 tests
npm run lint
npm run build
```

## Common edits

| I want to… | Edit |
| --- | --- |
| Add a project | Add an object to `src/data/projects.js` and a 1200×750 WebP screenshot to `public/projects/` |
| Feature / hide a project | Set `featured: true` or `hidden: true` on it (keep 3 featured) |
| Add a case study | Set `caseStudy: true` on the project and add its entry in `src/data/caseStudies.js` |
| Change skills | `src/data/skills.js` |
| Change about text, email, links | `src/data/profile.js` |
| Update the CV | Replace `public/cv/Suprakash-Ballav-CV.pdf` (same file name) |
| Switch to the external version | Set `MODE = 'external'` and fill `experience` in `src/data/profile.js` |

The tests check the data too: unique slugs, a case study for every `caseStudy: true` project, and that every screenshot file exists.

## Deploy (Vercel)

1. Push this folder to a new GitHub repo (e.g. `Suprakas/portfolio`).
2. vercel.com → Add New → Project → import the repo → framework **Vite** → Deploy.
3. In **Settings → Domains**, rename the domain to something like `suprakash.vercel.app` if it's free.
4. In `index.html`, change `og:image` to the full URL (`https://<your-domain>/og-image.jpg`) and add
   `<meta property="og:url" content="https://<your-domain>/" />`. LinkedIn needs full URLs for previews.
5. Put the live URL at the top of this README and in `profile.js` → `portfolioRepo` if the repo name differs.

`vercel.json` sends every path to `index.html`, so refreshing `/projects/openaisle` works.

## Project structure

```
src/
  app/          router (routes + lazy case-study route), app-level tests
  components/
    home/       Hero, Projects, Skills, About, Experience, Contact
    layout/     Header (sticky, mobile menu), Footer, ThemeToggle
    projects/   ProjectCard, ProjectImage, ProjectLinks
    ui/         ButtonLink, Icon, Section, Tag
  data/         profile, projects, skills, caseStudies  ← edit content here
  hooks/        useActiveSection, useDocumentTitle
  layouts/      RootLayout (skip link, focus and scroll handling)
  lib/          project helpers (+ tests)
  pages/        HomePage, CaseStudyPage, NotFoundPage
  styles/       Tailwind tokens for light and dark themes
  theme/        ThemeContext (provider + useTheme)
```
