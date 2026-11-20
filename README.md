# Iqbal Hassan — Portfolio (Astro)

Animated single-page portfolio built with Astro 5. No UI framework, no runtime dependencies.

## Run it
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

## Edit content
All text, projects, links and skills live in `src/data/resume.ts` — change it there and every section updates.

## Structure
- `src/pages/index.astro` — page sections + client-side animations (scroll reveal, count-up, typing line, project filter, card spotlight, copy email)
- `src/components/Hero.astro` — hero with the animated route map (Islamabad → Riyadh, Dubai, Kyiv, Abuja)
- `src/styles/global.css` — design tokens, light/dark theme, all styles
- `src/layouts/Layout.astro` — HTML shell, fonts, meta tags

Animations respect `prefers-reduced-motion`. Light and dark themes follow the visitor's system setting.

## Deploy
`dist/` is plain static HTML — drop it on Vercel, Netlify, GitHub Pages or Cloudflare Pages (build command `npm run build`, output `dist`).
# portfolio
