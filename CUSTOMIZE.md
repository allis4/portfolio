# Dark Obsidian Atelier — Product & UI/UX Portfolio

A zero-build, interactive portfolio website tailored for a **Product Designer & UI/UX Architect**, featuring an interactive UI/UX Journey Timeline, deep-dive Case Study Dossier Drawer (with Wireframe vs. Final UI toggle), a live Token Sandbox, and a `⌘K` / `Ctrl+K` quick-navigation palette.

## Project Structure

- `index.html` — Semantic page markup, sections, case study drawer, and command palette
- `styles/atelier.css` — Dark Obsidian Atelier design system, responsive layout, and motion tokens
- `scripts/app.js` — Interactive timeline filtering, case study reader, token sandbox, and keyboard navigation
- `data/portfolio-data.js` — **Single editable config file** for your name, role, bio, journey chapters, case studies, testimonials, and social links
- `assets/` — Bespoke dark-mode product design visuals (`case-fintech.jpg`, `case-ai-studio.jpg`, `case-wellness.jpg`)

## How to Customize in 5 Minutes

1. Open `data/portfolio-data.js`.
2. Update `profile` (`brandMark`, `name`, `role`, `location`, `availability`, `email`, `heroSummary`, `stats`, `socials`).
3. Edit `journey` chapters to reflect your own UI/UX career milestones, mindset shifts, and toolkit.
4. Swap `caseStudies` with your real projects and replace images in `assets/` (recommended `16:9` ratio).
5. Update `testimonials` with real quotes from PMs, engineers, or design leads.

## Preview & Deployment

- **Local preview**: Double-click `index.html` in your browser, or serve the folder with any static HTTP server (e.g., VS Code Live Server).
- **Deploy**: Upload the `Portfolio` folder directly to Netlify Drop, GitHub Pages, Cloudflare Pages, or Vercel — no build step required.
