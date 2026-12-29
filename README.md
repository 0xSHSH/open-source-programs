# Open Source Programs

[![Next.js](https://img.shields.io/badge/Next.js-16.3-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Build Status](https://github.com/0xSHSH/open-source-programs/actions/workflows/ci.yml/badge.svg)](https://github.com/0xSHSH/open-source-programs/actions)

A **production‑grade** Next.js 16 application for discovering open‑source mentorships, internships, and fellowships. It aggregates **27 programs**, an **interactive multi‑year timeline**, **85 curated resources**, and a **six‑stage contributor roadmap**.

---

## December 2026 update

[Kharagpur Winter of Code](https://kwoc.kossiitkgp.org/) is underway. Midterm evaluations are on December 31 and reports are due January 20.

| Program | 2027 application deadline |
|---|---|
| [NLnet Restack](https://nlnet.nl/restack/) and [CodeSupply](https://nlnet.nl/codesupply/) | January 3, 12:00 CET |
| [Season of KDE](https://season.kde.org/) | January 14 |
| [FSF spring internship](https://www.fsf.org/blogs/community/2026-intern-at-the-fsf) | January 19 |
| [CNCF LFX Term 1](https://github.com/cncf/mentoring/tree/main/programs/lfx-mentorship/2027/01-Mar-May) | February 16, 23:59 UTC (planned) |
| [Djangonaut Space Session 8](https://djangonaut.space/sessions/) | February 23 |
| [Google Summer of Code](https://developers.google.com/open-source/gsoc/timeline) | March 30, 18:00 UTC for contributors |

The directory uses UTC for countdowns. Where the organizer gives only a date, the listing stays open through that UTC day. Check the source for local cutoffs and changes. A missing date means no exact deadline has been verified.

## Quick Start

```bash
# Clone the repo
git clone https://github.com/0xSHSH/open-source-programs.git
cd open-source-programs

# Install dependencies (npm ci ensures reproducible installs)
npm ci

# Run the development server
npm run dev   # Open http://localhost:3000
```

## Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start the dev server (Turbopack). |
| `build` | Create a production build. |
| `start` | Serve the production build locally. |
| `lint` | Run ESLint (Next.js + TypeScript config). |
| `typecheck` | Run TypeScript compiler (`--noEmit`). |
| `format` | Format code with Prettier. |
| `validate:data` | Validate JSON datasets (schema, URLs, dates). |

## Tech Stack

| Concern | Choice |
|---|---|
| **Framework** | Next.js 16.3 (App Router, Turbopack) |
| **UI Runtime** | React 19.2 |
| **Language** | TypeScript 5 (strict) |
| **Styling** | Tailwind CSS v4 (CSS‑first `@theme`) |
| **Components** | shadcn/ui conventions on Radix primitives |
| **Animation** | Framer Motion 12 (prefers‑reduced‑motion support) |
| **Icons** | Lucide |
| **Data fetching** | React Query 5 (via `/api/programs` endpoint) |
| **Search** | Fuse.js 7 (single typed index) |
| **Theming** | next‑themes (dark‑first, system support) |
| **Command palette** | cmdk |
| **Content** | Validated JSON datasets in `/data` |

## Core Features

- **Programs** – Full‑text search, filters (status, difficulty, remote, paid), pagination, static detail pages with JSON‑LD metadata.
- **Timeline** – 93 dated events (2026‑2027) with year switcher, program filtering, and expected‑date labeling.
- **Resources** – 85 curated learning resources across 23 topics, each with difficulty, duration, rating, author, and maintenance year.
- **Roadmap** – Six stages (Beginner → Maintainer) with a 53‑step checklist persisted in `localStorage`.
- **Global Search** – Unified Fuse.js index across programs, resources, roadmap, articles, and organizations; accessible via `/search` and the command palette.
- **Quality of Life** – Bookmarks, favourites, recently viewed, share/copy link, reading progress bar, skeleton loading, empty states, 404 page, error boundary, dark mode, keyboard shortcuts.

## Accessibility & Performance

- Skip‑to‑content link, landmarks, and labelled controls.
- ARIA attributes (`aria‑pressed`, `aria‑current`, `aria‑live`, `role="switch"`).
- Visible focus rings; respects `prefers‑reduced‑motion`.
- Static generation for all content routes, `optimizePackageImports` for Lucide & Framer Motion, `next/font` with `display: swap`, AVIF/WebP assets, and cached API route (`s‑maxage=3600, stale‑while‑revalidate=86400`).
- Per‑page metadata, canonical URLs, Open Graph/Twitter cards, generated OG image, JSON‑LD, `sitemap.xml`, `robots.txt`, and a web manifest.

## Deployment

The repo is **Vercel‑ready** (`vercel.json` included). Set `NEXT_PUBLIC_SITE_URL` in `.env.example` to your production origin for correct canonical URLs and OG tags.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for guidelines on how to submit bugs, feature requests, and pull requests.

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Developer Directory

Discover more developer tools and resources on [ToolIndex](https://toolindex.org/).


---

If you found this repository useful, you can support [Shanmukh Sharma’s open-source work](https://buymeacoffee.com/shanmukhsharma).

[![Buy me a coffee](https://img.shields.io/badge/Buy_me_a_coffee-FFDD00?style=flat-square&logo=buymeacoffee&logoColor=000000)](https://buymeacoffee.com/shanmukhsharma)
