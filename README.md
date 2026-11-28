# Storey Fireplace & Chimney

A modern redesign of [storeyfireplace.net](https://storeyfireplace.net), built with [Astro](https://astro.build) as a fast, static site.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the build
```

## Structure

- `src/pages/` — Home, About, Services, Gallery, Reviews, Contact
- `src/components/` — Header (live "open now" status), Footer, CTA, brand marquee, cards
- `src/data/` — business info, hours, reviews, services and gallery captions (edit content here)
- `src/assets/` — photos reused from the original site (auto-optimized to responsive WebP at build)
- `src/styles/global.css` — design tokens (original palette: red `#C63A39`, maroon `#590B02`, charcoal `#333`, mist `#E1E5EF`)

## Notes

- The contact form has no backend: it opens the visitor's email app with the message pre-filled.
  To receive submissions directly, point it at a form service (Formspree, Netlify Forms, etc.).
- Deploys anywhere that serves static files (Netlify, Vercel, Cloudflare Pages, GitHub Pages).
