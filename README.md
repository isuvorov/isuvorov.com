# isuvorov.com

Personal site of Igor Suvorov — programmer and entrepreneur. Static site on Astro, deployed to GitHub Pages on every push to `master`.

```bash
npm install
npm run dev     # → http://localhost:4321
npm run build   # static output in dist/
npm run check   # type check
```

- **Texts** — `src/data/site.ts` (pages) and `src/i18n.ts` (hero in EN/RU/EL)
- **Pages** — `src/views/` (Home, About, Work, Contact), routes in `src/pages/`
- **Logo IS** — `src/components/LogoIS.astro`, sources in `docs/logo/`
- **Docs** — final copy `docs/site-copy.md`, slogan candidates `docs/hero-shortlist.md`, photos `docs/photos/`
