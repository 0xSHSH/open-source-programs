# Open Source Programs

[![Next.js](https://img.shields.io/badge/Next.js-16.3-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Build Status](https://github.com/yourusername/open-source-programs/actions/workflows/ci.yml/badge.svg)](https://github.com/yourusername/open-source-programs/actions)

A **production‑grade** Next.js 16 application that aggregates **open‑source mentorships, internships, and fellowships**.
It provides:

- **24 curated programs** with verified deadlines.
- An **interactive multi‑year timeline**.
- **85 learning resources** across 23 topics.
- A **six‑stage contributor roadmap** to help newcomers become maintainers.

> Inspired by `open-source-mv.vercel.app` and rebuilt from scratch as a real product.

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/open-source-programs.git
cd open-source-programs

# Install dependencies (npm ci guarantees a reproducible install)
npm ci

# Run the development server
npm run dev   # http://localhost:3000
```

## Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start the development server (Turbopack). |
| `build` | Create a production build. |
| `start` | Serve the production build locally. |
| `lint` | Run ESLint (flat config, Next.js core‑web‑vitals). |
| `typecheck` | Run TypeScript compiler with `--noEmit`. |
| `format` | Format code with Prettier. |
| `validate:data` | Validate JSON datasets (schema, enums, URLs, dates). |

## Stack Overview

| Concern | Choice |
|---|---|
| **Framework** | Next.js 16.3 (App Router, Turbopack, RSC) |
| **UI Runtime** | React 19.2 |
| **Language** | TypeScript 5 (strict) |
| **Styling** | Tailwind CSS v4 (CSS‑first `@theme`, no JS config) |
| **Components** | shadcn/ui conventions on Radix primitives |
| **Animation** | Framer Motion 12 (prefers‑reduced‑motion support) |
| **Icons** | Lucide |
| **Data fetching** | React Query 5 against `/api/programs` |
| **Search** | Fuse.js 7 (single typed index) |
| **Theming** | next‑themes (dark‑first, system support) |
| **Command palette** | cmdk |
| **Content** | Validated JSON datasets in `/data` |

## Architecture Highlights

```
app/                     # Routes, metadata, sitemap, robots, manifest, OG image
  api/programs/route.ts  # Filter + sort + paginate endpoint (React Query)
  programs/[slug]/       # 24 statically generated detail pages
components/              # UI components (shadcn‑style, Radix primitives)
constants/               # Site config, navigation, enums, storage keys
data/                    # JSON datasets (programs, resources, roadmap, articles)
hooks/                   # Custom React hooks (localStorage, bookmarks, etc.)
lib/                     # Data access, filtering, search index, SEO helpers
providers/               # Theme, React Query, command palette context
types/                   # TypeScript definitions (single source of truth)
utils/                   # Date and formatting helpers
scripts/                 # Data validation script (`validate-data.mjs`)
```

The data layer is isolated: only `lib/programs.ts` and `lib/resources.ts` read JSON, making it easy to swap the source for a CMS or database later.

## Features

- **Programs** – Full‑text search, filters (status, difficulty, remote, paid, etc.), server‑side pagination, static detail pages with JSON‑LD structured data.
- **Timeline** – 69 dated events across 2026‑2027, with year switcher, program filters, and expected‑date labeling.
- **Resources** – 85 curated learning resources with difficulty, duration, rating, author, and maintenance year.
- **Start Here** – Six‑stage roadmap with a 53‑step checklist persisted in `localStorage`.
- **Global Search** – Fuse.js index across programs, resources, roadmap stages, articles, and organizations, accessible via `/search` and the command palette.
- **Quality of Life** – Bookmarks, favourites, recently viewed, share/copy link, reading progress bar, skeleton loading, empty states, 404 page, error boundary, dark mode, keyboard shortcuts.

## Keyboard Shortcuts

| Keys | Action |
|------|--------|
| `Cmd/Ctrl + K` | Open command palette |
| `/` | Open global search |
| `G` then `P` / `T` / `R` / `S` / `B` | Navigate to Programs / Timeline / Resources / Start Here / Bookmarks |
| `?` | Show shortcut reference |

## Accessibility & Performance

- Skip‑to‑content link, landmarks, and labelled controls.
- ARIA attributes (`aria‑pressed`, `aria‑current`, `aria‑live`, `role="switch"`).
- Visible focus rings and `prefers‑reduced‑motion` support.
- Static generation for all content routes, `optimizePackageImports` for Lucide & Framer Motion, `next/font` with `display: swap`, AVIF/WebP images, and cached API route (`s‑maxage=3600, stale‑while‑revalidate=86400`).
- Per‑page metadata, canonical URLs, Open Graph/Twitter cards, generated OG image, JSON‑LD, `sitemap.xml`, `robots.txt`, and a web manifest.

## Deployment

The project is **Vercel‑ready** – just push to the `main` branch and Vercel will build it automatically. Set the `NEXT_PUBLIC_SITE_URL` environment variable (see `.env.example`) to your production origin for correct canonical URLs, sitemap, and OG tags.

## Contributing

Please see our [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to submit bugs, feature requests, and pull requests.

---

## License

Distributed under the MIT License. See `LICENSE` for more information.
