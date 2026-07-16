# RS Studio

Marketing site for RS Studio — a podcast & content studio rental business in Tashkent, Uzbekistan.

Built with React 18, TypeScript, and Vite. Fully trilingual (Russian / Uzbek / English) with a scroll-reveal animation system, responsive layout, and SEO metadata (OpenGraph, JSON-LD).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Scripts

- `npm run dev` — start the local dev server
- `npm run build` — type-check and build for production into `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## Project structure

- `src/components/` — one component + CSS module per section (Navbar, Hero, Equipment, Pricing, Gallery, Testimonials, Contact, Footer, ...)
- `src/i18n/` — typed translations (`ru` / `uz` / `en`) and the language context/provider
- `src/data/` — static equipment and pricing data
- `src/hooks/useReveal.ts` — IntersectionObserver-based scroll-reveal hook
- `src/assets/images/` — studio photos and logo
