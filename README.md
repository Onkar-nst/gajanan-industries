# Gajanan Precision Industries — website (React)

Redesign of gajananindustries.in. Same pages, copy and images as the current site, rebuilt as a modern, animated React app.

**Stack:** Vite · React 18 · React Router · Motion (Framer Motion) · Lenis smooth scroll · Lucide icons · self-hosted fonts (Archivo, Inter, JetBrains Mono).

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in dist/
npm run preview   # serve the build locally
```

## Deploy

`npm run build` outputs a static site in `dist/`. Upload the **contents** of `dist/` to the web root.

- **Apache / cPanel:** `public/.htaccess` is copied into `dist/` and makes deep links like `/about` work.
- **Netlify / Vercel:** add the usual SPA rewrite (all routes → `/index.html`).
- Old URLs (`/about.html`, `/products.html` …) redirect to the new routes.

## Where things live

| What | Where |
|---|---|
| All text content (single source) | `src/data/content.js` |
| Pages | `src/pages/` |
| Header, footer, contact form, animation helpers | `src/components/` |
| Design system (colours, type, layout) | `src/styles/global.css` |
| Optimised images (WebP) | `public/assets/` |
| Original downloads from the old site | `source-assets/` (not used by the build) |

**Edit content:** change `src/data/content.js`. Every page reads from it.
**Add products:** drop `N.webp` into `public/assets/products/<category>/` and bump the count in `productCategories`.
**Social links:** set the URLs in `company.social` (they are `#` on the current site too).

## Contact form

Right now the form validates the input, then opens the visitor's email app with the message pre-filled and addressed to `anand@gajananindustries.in`. To receive submissions directly, point `handleSubmit` in `src/components/ContactSection.jsx` at a backend: a small Node/Express + Nodemailer endpoint, or a form service.
