# asaleh.dev — Backend & Systems Engineering Portfolio

Minimalist, editorial-grade engineering portfolio for **Ahmed Saleh** (`https://asaleh.dev`), built around the principle of **making invisible backend engineering visible** through real production systems, System Design Documents (SDDs), clean vector architecture diagrams, technical writing, a Reading Shelf (papers & books), and fixed-scope engineering services.

> **Repository Status:** Day-0 governance & roadmap bootstrap. All architecture decisions, design tokens, Astro implementation, SDDs, diagrams, and launch steps are tracked via **GitHub Milestones (`M0`–`M5`)**, **Parent Epics**, **native Sub-Issues**, and **native `blocked_by` dependencies**.

---

## Core Architecture (Planned)

- **Framework:** Astro + TypeScript (strict) + Tailwind CSS (CSS custom property tokens)
- **Content Engine:** File-based MDX with Zod-validated Astro Content Collections (`systems`, `blog`, `reading`) + Shiki syntax highlighting
- **Visual System:** *Warm Paper Technical Spec* (`#FBFAF7` paper, `#16181D` ink, `#0F5B4E` deep teal structure, `#B5482B` brick signal) light-first + derived dark-mode toggle
- **Diagrams:** Hand-authored semantic inline SVG components using Warm Paper tokens, strict orthogonal `10px` grid, 3-colour max, verb-labelled edges, single-idea captions + click-to-zoom lightbox (Mermaid optional authoring reference only)
- **Hosting & Ops:** Cloudflare Pages (PR preview deploys), `personal-os` sanitized JSON sync, Umami privacy-first analytics, Cal.com booking, and n8n webhook contact intake with `mailto:` fallback

---

## Milestone Roadmap

| Milestone | Scope |
| :--- | :--- |
| **M0 — Day-0 Governance, Architecture & Design System ADRs** | ADRs (Astro/IA, Design Tokens, Diagram Standard), Astro + Tailwind + MDX scaffold, CI build/typecheck/a11y gates |
| **M1 — Minimal Shell, Design System & Core Routes** | Self-hosted `.woff2` typography, Light/Dark token engine, minimal nav/footer, editorial homepage (`/`), `/about`, `personal-os` data sync |
| **M2 — Systems Showcase, SDD Engine & Vector Diagrams** | SDD Content Collection + RFC layout, `<DiagramFrame>` zoom lightbox + inline SVG diagram pipeline, 3 founding SDDs + 2 Live Project entries |
| **M3 — Technical Blog, Reading Shelf & RSS** | Blog collection + Shiki + TOC + topic filters + `/rss.xml`, 2 founding technical posts, `/reading` shelf (Papers & Books) with 3–4 real notes |
| **M4 — Freelance Conversion, SEO, Observability & Launch** | `/services` fixed-scope offers + Cal.com, real Contact intake (n8n + `mailto:` fallback), SEO/JSON-LD/OG images, Umami, WCAG/Lighthouse verification, Cloudflare Pages launch |
| **M5 — Post-Launch: Videos, Live Telemetry & Archival** | Short architecture walkthrough video embeds, live homelab health badge, archive legacy `AbooSalh/portfolio` |

---

## Delivery Workflow

1. Pick an unblocked Sub-Issue from the active Milestone / Project board.
2. Branch off `main`: `<type>/<issue-id>-<short-slug>` (e.g., `feat/12-token-engine`, `docs/07-adr-stack`).
3. Follow **Conventional Commits**: `<type>(<scope>): <imperative summary>`.
4. Open a Pull Request referencing `Closes #<issue-id>` and verify `Hygiene & Secret Scan` + build checks pass before merging.

For the complete branch, commit, issue-dependency, visual verification, and diagram PR workflow, see [CONTRIBUTING.md](./CONTRIBUTING.md). All AI agents and contributors follow [AGENTS.md](./AGENTS.md); Claude Code starts with the concise adapter in [CLAUDE.md](./CLAUDE.md).
