# isuvorov.com

Personal site of Igor Suvorov — programmer and entrepreneur. Static site on Astro, deployed to GitHub Pages on every push to `master`.

```bash
npm install
npm run dev     # → Astro http://localhost:4321 + Storybook http://localhost:6006
npm run dev:astro / npm run dev:storybook   # one at a time
npm run build   # static output in dist/
npm run check   # type check
```

- **Iteration 1** — one page: hero + contacts. Plan for iteration 2 — `docs/iterations.md`
- **Texts** — `src/data/site.ts` (contacts) and `src/i18n.ts` (hero in EN/RU/EL)
- **Page** — `src/views/Home.astro` (body: `Page` = Nav + sections + Footer, no `<html>`); routes in `src/pages/` wrap it in `Layout`
- **Storybook** — `npm run dev:storybook` → http://localhost:6006 (`npm run dev` starts it together with Astro). `Pages` and `Sections` — only what is on the site now (`src/views/`, `src/components/`); `Legacy` — pages and blocks of the full site from `e7cf2be` and rejected contacts variants (`src/legacy/`). One story per block, width via the Viewport button (Desktop 1440 / Tablet 810 / Phone 390)
- **Logo IS** — `src/components/LogoIS.astro`, sources in `docs/logo/`
- **Rules for agents** — `CLAUDE.md` (e.g. RU always «Программист-предприниматель»)
- **Docs** — final copy `docs/site-copy.md`, slogan candidates `docs/hero-shortlist.md`, photos `docs/photos/`
