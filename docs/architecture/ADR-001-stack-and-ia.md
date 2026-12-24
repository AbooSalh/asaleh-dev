---
title: "ADR-001: Information architecture, Astro + Cloudflare Pages and the Hussein Nasser 9-tool mapping"
status: Accepted
date: 2026-12-24
deciders:
  - Ahmed Saleh
related_issues:
  - 7
  - 8
  - 9
  - 10
  - 11
  - 14
  - 15
  - 19
  - 26
  - 33
  - 37
  - 38
related_adrs:
  - ADR-002
  - ADR-003
---

# ADR-001: Information architecture, Astro + Cloudflare Pages, and the Hussein Nasser 9-tool mapping

## Context and constraints

`asaleh.dev` is a public engineering portfolio for Ahmed Saleh, a backend and systems engineer in Alexandria, Egypt (AIU B.Sc. Computer Science, ABET-accredited, graduating May 2027). Two audiences share the same routes:

- Technical recruiters and staff engineers who scan for production systems, design judgment, and evidence they can check.
- Freelance founders and small teams evaluating fixed-scope work on `/services`.

The site is read more than clicked, which sets most of the constraints:

- Indexable content must be in the initial HTML response, so crawlers and slow devices see SDDs, posts, and notes without running JavaScript.
- JavaScript stays near zero by default. The theme toggle, mobile navigation, diagram zoom, copy-code button, and contact form are small isolated islands; there is no SPA shell, client-side router, or third-party UI runtime.
- Content lives in git. MDX and JSON files in this repository are the source of truth, validated at build time with Zod. Page content has no CMS or database.
- Public data is sanitized. Identity, links, experience, and metrics come from `personal-os/exports/public-data.json` through the sync script from #15. Private `personal-os` files never enter this repository.
- `asaleh.dev` already resolves through Cloudflare DNS, so hosting stays in the same account without moving nameservers.
- One person maintains the stack, which makes fewer moving parts the tie-breaker.
- Production systems and academic MVPs carry separate labels, and displayed numbers come from the metrics registry instead of prose.

## Decision

I'm choosing Astro with strict TypeScript, Tailwind CSS mapped to CSS custom property tokens, and Zod-validated MDX content collections, built as static output and hosted on Cloudflare Pages.

- Rendering: `output: 'static'` in Astro. Cloudflare Pages builds `dist/` from Git and publishes preview deployments for pull requests. No Astro adapter and no server runtime ship with the site.
- Stack components: Astro, strict TypeScript, Tailwind CSS with custom-property tokens, `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, Shiki, and Zod content schemas. Exact package versions belong to scaffold #10.
- Information architecture: six top-level pages (`/`, `/systems`, `/blog`, `/reading`, `/services`, `/about`), two dynamic detail templates (`/systems/[slug]`, `/blog/[slug]`), and three machine endpoints (`/rss.xml`, `/sitemap-index.xml`, `/robots.txt`).
- Data channels: build-time content, local islands, and external interactions, defined under "Data and rendering model".
- Visual tokens, typography, and diagram rules are owned by ADR-002 and ADR-003. This ADR references them and leaves their details alone.

Issue #7 says "Exact 6 routes" and then lists eight paths. The six top-level pages are the navigation routes; `/systems/[slug]` and `/blog/[slug]` are detail templates. This record treats both groups as the full IA and tracks the machine endpoints separately.

## Options considered

| Criterion | Astro + MDX + Cloudflare Pages | Next.js App Router + Vercel | Hugo or Eleventy |
| :--- | :--- | :--- | :--- |
| Initial HTML and JS default | Static HTML per route; zero JS unless an island is added | App Router centres on React rendering; static export works but needs discipline to keep pages free of client JS | Pure static HTML with minimal JS |
| MDX and typed content | Built-in Content Collections with Zod and `@astrojs/mdx` | MDX works, but schema validation and content loading need app-level setup | Hugo has no first-class MDX; Eleventy needs plugins and custom schema wiring |
| Interactive islands | Built-in islands (`.astro` first, React only if needed) | React is the default; controlling hydration at component level takes extra care | No island model; add hand-written JS or components |
| SEO outputs | Static HTML plus build-time RSS, sitemap, JSON-LD, and OG generation | Strong metadata route APIs; RSS and OG need custom code, and full App Router rendering adds a runtime | RSS and sitemap built in; JSON-LD and OG cards need templates or plugins |
| Hosting and previews | Cloudflare Pages Git builds and PR previews; no adapter for static output | Vercel has mature preview deploys and analytics, with platform-coupled features | Static output deploys to Cloudflare Pages; previews work, but the toolchain is separate |
| Lock-in and ops cost | One static build on Cloudflare next to existing DNS | A second platform contract and serverless runtime for features this site does not need | Low runtime cost; more glue code for MDX, validation, and islands |
| Fit for this site | Content-first HTML, typed MDX, islands only when needed | More framework than the content model needs | Good static baseline, weaker MDX and component story |

Honest trade-offs:

- Astro has a smaller ecosystem than Next.js. If a complex React widget ever becomes necessary, an Astro island can host it, but the default should stay `.astro` components with no client runtime.
- Next.js App Router on Vercel brings the most polished preview and deployment integration. For pages that change only on deploy, server rendering and a platform runtime add cost without improving SEO; static export of Next.js also gives up parts of the App Router feature set.
- Hugo and Eleventy produce very fast static sites. They would leave me stitching together MDX, Zod schemas, Shiki highlighting, and interactive components, and each new content type would repeat that work.

## Information architecture

### Top-level pages and detail templates

| Route | Kind | Purpose | Content source | Phase |
| :--- | :--- | :--- | :--- | :--- |
| `/` | page | Landing: hero, compact experience snapshot, four-metric proof ledger, featured systems, selected writing (only when posts exist), services link | `src/pages/index.astro`, `profile.json`, `metrics.json`, `systems` and `blog` collections | M1; writing section M3 |
| `/systems` | page | Index of production systems and SDDs | `systems` collection | M2 |
| `/systems/[slug]` | template | SDD detail: RFC sections, metrics, diagrams, optional walkthrough video | `src/content/systems/<slug>.mdx` | M2; video slot M5 |
| `/blog` | page | Article index with topic filters | `blog` collection (published only) | M3 |
| `/blog/[slug]` | template | Article layout with Shiki code blocks, TOC, and MDX components | `src/content/blog/<slug>.mdx` | M3 |
| `/reading` | page | Reading shelf for books and papers with status filters | `reading` collection | M3 |
| `/services` | page | Three fixed-scope offers, process, terms, Cal.com booking CTA, contact intake | Page content, `PUBLIC_CAL_URL`, `PUBLIC_CONTACT_WEBHOOK_URL` | M4 |
| `/about` | page | Experience, stack, AIU CS (ABET), certifications, homelab spec, optional live status | `profile.json`, page content, optional status island | M1; live status M5 |

A custom `/404` page, if added during scaffold work, is framework plumbing and does not change this route set.

### Machine endpoints

| Endpoint | Output | Source | Phase |
| :--- | :--- | :--- | :--- |
| `/rss.xml` | RSS 2.0 feed of published blog posts and SDDs, reverse-chronological, absolute `https://asaleh.dev` URLs | `src/pages/rss.xml.ts` with `@astrojs/rss` (#26) | M3 |
| `/sitemap-index.xml` | Sitemap index for public routes, pointing at child URL sets such as `/sitemap-0.xml`; drafts excluded | Build output from `@astrojs/sitemap` (#33) | M4 |
| `/robots.txt` | Crawl rules and sitemap reference | Static file or route (#33) | M4 |

`/sitemap-index.xml` is the canonical sitemap endpoint because it is what `@astrojs/sitemap` emits without custom routing; `robots.txt` points to it. No draft route appears in the sitemap or the feed. A `/sitemap.xml` alias is not part of v1; if a consumer needs one later, add it as an explicit redirect and update the references.

### Content collections and data

| Source | Path | Validation and owner | Surfaces |
| :--- | :--- | :--- | :--- |
| `systems` | `src/content/systems/<slug>.mdx` | Zod `systems` schema (#18): `docId`, status, role, stack, summary, dates, links, `featured`, `order` | `/systems`, `/systems/[slug]`, featured rows on `/`, `/rss.xml` |
| `blog` | `src/content/blog/<slug>.mdx` | Zod `blog` schema (#25): title, description, `publishedAt`, optional `updatedAt`, tags enum, `draft` | `/blog`, `/blog/[slug]`, selected writing on `/`, `/rss.xml`; drafts excluded from production builds |
| `reading` | `src/content/reading/<slug>.mdx` | Zod `reading` schema (#29): title, author, `kind` (Book or Paper), year, `status` (Read, Reading, Notes), topics, `oneLineTakeaway`, `sourceUrl`, `hasNotes` | `/reading` |
| Metrics registry | `src/data/metrics.json`, validated by `src/lib/metrics.ts` | `{ id, value, unit, scope, kind, method, asOf }` (#15); unknown IDs fail `pnpm check` and `pnpm build` | Rendered through `<Metric>` and `<MetricStrip>` on `/`, SDDs, and other pages |
| Profile | `src/data/profile.json`, synced from sanitized `personal-os` exports | Zod profile schema (#15) | `/`, `/about` |
| Page copy | `src/pages/*.astro` | Typed Astro templates | `/services` and static sections |

### Navigation and links

- The header holds the `asaleh.dev` wordmark linking to `/`, plus five links: Systems (`/systems`), Writing (`/blog`), Reading (`/reading`), Services (`/services`), About (`/about`) (#14). The active route uses `aria-current="page"` and a structural cue.
- The footer repeats profile links (GitHub, LinkedIn, LeetCode), RSS (`/rss.xml`), and email. Outbound links from the layout use `target="_blank" rel="noopener noreferrer"` with an accessible cue.
- `/` links to `/systems/[slug]` and `/blog/[slug]` entries only when published content exists; empty sections are omitted rather than replaced with placeholders.
- SDDs can link to related blog posts and diagrams; blog posts can link to SDDs; `/services` proof links point to real SDD routes; `/about` can point readers to `/services`.
- Every published page is reachable from navigation or an in-page link and appears in the sitemap. Draft entries are never linked.
- Internal links are root-relative.

### URLs, slugs, and canonicals

- Canonical origin is `https://asaleh.dev`. The retired `abosaleh.site` domain never appears in HTML, feeds, or metadata.
- Slugs are lowercase kebab-case and stay stable after publication. If a slug has to change, add a redirect in the same change.
- Scaffold #10 sets one trailing-slash and build-format policy. Canonical tags, sitemap URLs, RSS links, and internal links all use that same form.
- Each route defines one canonical URL via the `<SEO />` component (#33). Drafts and unpublished content never get canonical URLs or index entries.

## Data and rendering model

The site renders pages from build-time content and uses JavaScript only for controls that need it.

| Channel | Examples | Rule |
| :--- | :--- | :--- |
| Build-time content | MDX collections (`systems`, `blog`, `reading`), `metrics.json`, `profile.json` from sanitized `personal-os` exports | Astro reads these at build time and emits complete HTML. Indexable content never depends on a client-side fetch. |
| Local islands | Theme toggle and zero-FOUC init, mobile nav, `<DiagramFrame>` zoom, copy-code, contact intake | Small TypeScript or vanilla islands with no external data needed for initial render. Each implements its loading, error, success, empty, disabled, and long-content states where applicable. |
| External interactions | Contact form POST to n8n webhook with prefilled `mailto:` fallback (#32), Cal.com booking URL (#31), optional homelab status badge (#38, M5), env-gated Umami script (#34), click-to-load video facade (#37, M5) | Optional and env-gated; network failure degrades cleanly and never blocks page content. No internal hostnames, container names, or private endpoints are exposed. |

### Contact intake boundary

The contact form posts to a public webhook URL, so the receiver is the trust boundary. Validation, payload size limits, per-IP rate limiting, and optional Turnstile token verification belong at the n8n webhook, or at a small Pages Function or Worker proxy added later only if direct webhook abuse becomes a recurring problem. The browser sends no privileged credentials beyond the public intake URL, and a failed or rejected request falls back to the prefilled `mailto:` draft without clearing the form (#32). The honeypot field filters naive bots but does not count as enforcement.

### Why static HTML fits SEO

All indexable routes are prerendered to complete HTML at build time, so crawlers and social scrapers read the full page without executing JavaScript. Canonical tags, JSON-LD, sitemap entries, RSS items, and OpenGraph metadata are generated during the build (#33, #26), then served from Cloudflare Pages.

Next.js SSR on Vercel would not improve indexing for pages whose content only changes at deploy time; it would add a server runtime and platform coupling. Edge SSR becomes relevant only when per-request HTML must differ per visitor, such as authenticated or personalized views, and none of that is in scope. If a future live widget needs to be indexed, bake its output into HTML at build time or rebuild on a schedule instead of rendering it client-side.

## Hussein Nasser 9-tool mapping

Hussein Nasser's 2021 talk "Show your Backend Engineering Skills To Recruiters" lists nine artifacts that make backend work visible: live projects, system design documents, diagrams, UX/UI, blog articles, papers, books, videos, and podcasts. The matrix maps each artifact to a surface on the site, a delivery phase, and current scope.

| Tool | Surface on asaleh.dev | Phase | Status and notes |
| :--- | :--- | :--- | :--- |
| Live Projects | `/systems` index and featured system rows on `/` (#24, #16) | M2 | Production systems and academic work labeled honestly |
| System Design Documents | `/systems/[slug]` RFC template (#18), seeded with SDD-01 to SDD-03 (#21, #22, #23) | M2 | Validated by the `systems` collection schema |
| Architectural/System Diagrams | MDX diagrams in SDDs and blog posts via `<DiagramFrame>` (#19) | M2 | Format and geometry rules live in ADR-003; no client-side Mermaid bundle |
| UX/UI (Minimal UI) | Shared Warm Paper shell, typography, tokens, and responsive layout (#12, #13, #14) | M1 | The portfolio is the UI sample; token and type details live in ADR-002 |
| Blog Articles | `/blog` index and `/blog/[slug]` posts (#25, #27, #28) | M3 | Drafts stay out of production builds and `/rss.xml` |
| Papers | `/reading` with `kind: Paper` (#29, #30) | M3 | Status stays honest: `Read` only when actually finished |
| Books | `/reading` with `kind: Book` (#29, #30) | M3 (v1) | Included in v1 through the same Reading Shelf |
| Walkthrough Videos | Click-to-load video facade inside `/systems/[slug]` (#37) | M5 | Static poster and duration; zero third-party player JS until the reader presses play |
| Podcasts | None | Deferred | No route or player in v1; revisit only if real audio episodes exist |

## Consequences and reversibility

Positive outcomes:

- Public pages are static files on Cloudflare Pages. Deploys need no server, and PR previews come from the same build.
- Zod validation and the metrics registry fail the build on bad frontmatter or unknown metric IDs, so invalid content doesn't ship.
- Readers get full content with JavaScript disabled; scripts enhance specific controls.
- Hosting is portable. `dist/` can move to another static host, URLs are root-relative, and Cloudflare DNS stays independent of the build.
- SEO output is deterministic and generated at build time instead of depending on client rendering.

Costs:

- Astro's ecosystem is smaller than Next.js and React. Using `.astro` components first and React only inside an island trades some component reuse for a low JS baseline.
- Content edits, new posts, and profile refreshes go through git and a deploy. That fits a solo maintainer; if non-technical editing becomes necessary, a git-based CMS or content pipeline can handle it, while a runtime database would add a backend the rest of the site doesn't need.
- Live values are not available per request. A live badge needs an island fetch or a scheduled rebuild.
- Contact delivery depends on n8n and a webhook URL. The prefilled `mailto:` fallback keeps the page useful when the webhook is unset or failing.

Reversibility triggers:

- Add a Cloudflare adapter or Worker route, and only for that route, when a page needs per-request HTML such as auth or personalization. Keep content routes prerendered and re-check SEO and caching for the dynamic route.
- Add a git-based CMS if editing in git becomes the bottleneck; it must still commit MDX and JSON that Zod can validate.
- Revisit hosting if Cloudflare Pages limits builds, headers, or previews in a way a static workflow cannot work around. Because output is plain files, a move does not require redefining routes.

## Non-goals

- No CMS, database, or runtime content API.
- No heavy SPA hydration, client-side router, or JavaScript-rendered main content.
- No Astro adapter, server runtime, or edge SSR in v1.
- No podcast platform or audio hosting.
- No exact dependency versions in this ADR; scaffold #10 pins them in `package.json` and the lockfile.
- No token values, type scale, or diagram geometry rules in this ADR; ADR-002 and ADR-003 own those.

## Follow-ups and references

- ADR-002, tokens and typography: issue [#8](https://github.com/AbooSalh/asaleh-dev/issues/8) (pending).
- ADR-003, diagram standard: issue [#9](https://github.com/AbooSalh/asaleh-dev/issues/9) (pending).
- Scaffold and CI: issue [#10](https://github.com/AbooSalh/asaleh-dev/issues/10) pins versions and `output: 'static'`; issue [#11](https://github.com/AbooSalh/asaleh-dev/issues/11) adds typecheck, build, and link/hygiene checks.
- Data and content: [#15](https://github.com/AbooSalh/asaleh-dev/issues/15) personal-os sync and metrics registry, [#14](https://github.com/AbooSalh/asaleh-dev/issues/14) layout and navigation, [#18](https://github.com/AbooSalh/asaleh-dev/issues/18) systems collection, [#19](https://github.com/AbooSalh/asaleh-dev/issues/19) diagram pipeline, [#25](https://github.com/AbooSalh/asaleh-dev/issues/25) blog engine, [#26](https://github.com/AbooSalh/asaleh-dev/issues/26) RSS, [#29](https://github.com/AbooSalh/asaleh-dev/issues/29) reading shelf, [#33](https://github.com/AbooSalh/asaleh-dev/issues/33) SEO, sitemap, robots, and OG cards.
- Conversion and post-launch: [#31](https://github.com/AbooSalh/asaleh-dev/issues/31) services page, [#32](https://github.com/AbooSalh/asaleh-dev/issues/32) contact intake, [#34](https://github.com/AbooSalh/asaleh-dev/issues/34) analytics, [#37](https://github.com/AbooSalh/asaleh-dev/issues/37) video facade (M5), [#38](https://github.com/AbooSalh/asaleh-dev/issues/38) homelab status strip (M5), [#40](https://github.com/AbooSalh/asaleh-dev/issues/40) operational metric refresh.
- Repository contracts: [AGENTS.md](../../AGENTS.md) and [CONTRIBUTING.md](../../CONTRIBUTING.md).
- Background: Hussein Nasser, "Show your Backend Engineering Skills To Recruiters - Building a Full Backend Portfolio" (YouTube, 2021), https://www.youtube.com/watch?v=nIracKeqsFk.
