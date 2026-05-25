# Serenity Spa

A modern, production-grade landing experience for Serenity Spa, built with the latest tooling for performance, motion, and developer ergonomics.

## Stack

- **Next.js 14** (App Router) — React framework with server components and image optimization
- **Tailwind CSS v4** — Utility-first styling via the new `@tailwindcss/postcss` pipeline
- **Framer Motion** — Declarative animations and gesture handling
- **TypeScript** — Strict, end-to-end type safety

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — start the local development server
- `npm run build` — create an optimized production build
- `npm run start` — run the production build locally
- `npm run lint` — lint the project with `next lint`
- `npm run typecheck` — run TypeScript in `--noEmit` mode

## Folder Structure

```
serenity-spa/
├─ app/          # App Router pages, layouts, and route segments
├─ components/   # Reusable UI components
├─ lib/          # Utilities, helpers, and shared logic
├─ public/       # Static assets
└─ ...
```

The `@/*` path alias maps to the project root, so imports like `@/components/...` and `@/lib/utils/cn` resolve cleanly.

## Credits

Placeholder photography is sourced from [Unsplash](https://unsplash.com). Please review individual photographer credits before using imagery in production.
