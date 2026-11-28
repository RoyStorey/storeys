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
- `src/assets/` — photos reused from the original site (auto-optimized to WebP + JPEG fallback at build)
- `src/styles/global.css` — design tokens (original palette: red `#C63A39`, maroon `#590B02`, charcoal `#333`, mist `#E1E5EF`)

## Built for older computers & browsers

Much of our audience uses older machines, so the site is intentionally light:

- **No JavaScript needed to read anything.** Every page is plain HTML/CSS; the few small scripts (menu, "open now", gallery viewer) are optional extras written in old-browser-friendly JavaScript.
- **Images:** WebP for modern browsers with automatic **JPEG fallback** for older Safari/Windows; lazy-loaded; sized to the screen.
- **One web font family** (Playfair Display, headings only, ~60 KB); body text uses the computer's built-in font.
- **No heavy effects:** no blur filters, no scroll animations, no looping animations.
- **Google Maps only loads when clicked** (saves 1–2 MB of scripts).
- **Build targets older browsers** (Safari 12+, Chrome 64+, Edge 79+, Firefox 67+) via Lightning CSS.
- Larger base text (18px) and higher-contrast gray text for readability.

Typical first load: **70–180 KB per page**.

## Notes

- The contact form has no backend: it opens the visitor's email app with the message pre-filled.
  To receive submissions directly, point it at a form service (Formspree, Netlify Forms, etc.).
- Deploys anywhere that serves static files (Netlify, Vercel, Cloudflare Pages, GitHub Pages).
