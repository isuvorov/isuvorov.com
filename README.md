# isuvorov.com

Personal site of Igor Suvorov — programmer and entrepreneur. Static site on Astro, deployed to GitHub Pages on every push to `master`.

```bash
npm install
npm run dev     # → http://localhost:4321
npm run build   # static output in dist/
npm run check   # type check
```

- **Iteration 1** — one page: hero + contacts. Plan for iteration 2 — `docs/iterations.md`
- **Texts** — `src/data/site.ts` (contacts) and `src/i18n.ts` (hero in EN/RU/EL)
- **Page** — `src/views/Home.astro`, routes in `src/pages/`
- **Lab** — `/lab` (`npm run dev` or `LAB=1 npm run build`): every variant of the contacts block (`src/components/doors/`) and every block of the full site from `e7cf2be` (`src/lab/legacy/`), desktop + 390px phone frame. Never built for production
- **Logo IS** — `src/components/LogoIS.astro`, sources in `docs/logo/`
- **Rules for agents** — `CLAUDE.md` (e.g. RU always «Программист-предприниматель»)
- **Docs** — final copy `docs/site-copy.md`, slogan candidates `docs/hero-shortlist.md`, photos `docs/photos/`
