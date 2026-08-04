# Open Source Programs

A production-grade Next.js 16 application for discovering open source mentorships, internships and
fellowships: 24 programs with verified deadlines, an interactive multi-year timeline, 85 curated
learning resources across 23 topics, and a six-stage contributor roadmap.

Inspired by `open-source-mv.vercel.app`, rebuilt from scratch as a real product.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16.3 (App Router, Turbopack, RSC) |
| UI runtime | React 19.2 |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS v4 (CSS-first `@theme`, no JS config) |
| Components | shadcn/ui conventions on Radix primitives (hand-authored, fully owned) |
| Animation | Framer Motion 12, gated behind `prefers-reduced-motion` |
| Icons | Lucide |
| Data fetching | React Query 5 against a real `/api/programs` route |
| Search | Fuse.js 7 over a single typed index of every entity |
| Theming | next-themes, dark-first with system support |
| Command palette | cmdk |
| Content | Validated JSON datasets in `/data` |

### A note on versions

The brief asked for React 20. The latest published React is **19.2.8**, which is what Next.js 16
targets, so the project pins React 19.2. Everything else in the requested stack is on its current
release. Tailwind v4 needs no `tailwind.config.ts` - tokens live in `app/globals.css` under `@theme`.

## Scripts

```bash
npm run dev            # dev server (Turbopack)
npm run build          # production build
npm run start          # serve the production build
npm run lint           # ESLint (flat config, next/core-web-vitals + typescript)
npm run typecheck      # tsc --noEmit
npm run validate:data  # dataset integrity gate (schema, enums, https, dates)
npm run format         # Prettier
```

`npm run validate:data` is the contract behind the content: it fails the build if any program is
missing a field, any enum is wrong, any link is not HTTPS, any id is duplicated, any event date is
malformed, or a program is marked paid with a zero stipend.

## Architecture

```
app/                      routes, metadata, sitemap, robots, manifest, OG image
  api/programs/route.ts   filter + sort + paginate endpoint used by React Query
  programs/[slug]/        24 statically generated detail pages (generateStaticParams)
components/
  ui/                     shadcn-style primitives (button, dialog, select, command, ...)
  layout/                 header, mobile drawer, command palette, theme toggle, back to top
  home/ programs/ timeline/ resources/ roadmap/ search/ bookmarks/
  shared/                 cross-feature pieces (cards, chips, pagination, empty states)
constants/                site config, navigation, categories, enums, storage keys
data/                     programs, resources, roadmap, articles (JSON, validated)
hooks/                    localStorage, bookmarks, recently viewed, debounce, shortcuts
lib/                      data access, filtering, search index, SEO builders
providers/                theme, React Query, command palette context
types/                    the single source of truth for every entity
utils/                    date and formatting helpers
scripts/                  data validation
```

The data layer is deliberately isolated: `lib/programs.ts` and `lib/resources.ts` are the only
modules that read JSON, so swapping the datasets for a CMS or database later means changing those
files and nothing else.

## Features

**Programs.** Full-text query across title, organization, description, eligibility, tags and stack;
filters for status, difficulty, category and technology; toggles for paid / beginner friendly /
remote / worldwide; six sort orders; server-side pagination with `keepPreviousData` so page changes
never flash empty. Detail pages carry key facts, a per-program timeline, related programs, JSON-LD
`EducationalOccupationalProgram` structured data, and share / copy / bookmark actions.

**Timeline.** 69 dated events across 2026 and 2027. Switch years, filter to specific programs,
restrict to deadlines only or to officially confirmed dates only, then click any event to open its
detail dialog and jump to the program. Estimated dates are always labelled `Expected` - the app
never presents an informed guess as an official date.

**Resources.** 85 resources across 23 topics, each with difficulty, duration, rating, author, a
`why it is recommended` line and a maintenance year. Thumbnails are generated locally from an accent
and initials, so no third-party image ever blocks LCP or renders broken.

**Start here.** Six stages (Beginner to Maintainer) with outcomes, skills, a 53-step checklist whose
progress persists in `localStorage`, practice projects, real starter repositories, videos and
articles.

**Global search.** One Fuse.js index over programs, resources, roadmap stages, articles and
organizations, available both at `/search` and through the command palette.

**Quality of life.** Bookmarks, resource favourites, recently viewed, share and copy link, reading
progress bar on detail pages, back to top, skeleton loading, purposeful empty states, a real 404, an
error boundary, dark mode, and keyboard shortcuts.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| `Cmd/Ctrl` + `K` | Command palette |
| `/` | Open search |
| `G` then `P` / `T` / `R` / `S` / `B` | Programs / Timeline / Resources / Start here / Bookmarks |
| `?` | Shortcut reference |

## Accessibility and performance

- Skip-to-content link, landmark elements, and labelled nav, form and dialog controls.
- Semantic `aria-pressed`, `aria-current`, `aria-live` and `role="switch"` on interactive filters.
- Visible focus rings everywhere; all animation collapses under `prefers-reduced-motion`.
- Static generation for every content route, `optimizePackageImports` for Lucide and Framer Motion,
  `next/font` with `display: swap`, AVIF/WebP image formats, and a cached API route
  (`s-maxage=3600, stale-while-revalidate=86400`).
- Per-page metadata, canonical URLs, Open Graph and Twitter cards, generated OG image, JSON-LD,
  `sitemap.xml`, `robots.txt` and a web manifest.

## Deployment

Vercel-ready (`vercel.json` included). Set `NEXT_PUBLIC_SITE_URL` to your production origin so
canonical URLs, the sitemap and Open Graph tags resolve correctly; see `.env.example`.

## Data accuracy

Dates were researched against official sources in August 2026 - GSoC 2026 (coding ends Nov 2),
Outreachy December 2026 cohort, LFX 2026 Term 3 (Sep 7 - Nov 27), MLH Fall 2026 (Sep 14 - Dec 4),
Summer of Bitcoin, Season of KDE, Hacktoberfest and more. Anything not yet announced is stored with
`confirmed: false` and surfaced as `Expected` in the UI. Always confirm on the official program site
before applying.
