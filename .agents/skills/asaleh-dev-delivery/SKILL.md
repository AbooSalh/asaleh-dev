---
name: asaleh-dev-delivery
description: "Repo-local delivery workflow for asaleh.dev. Use when planning, authoring, or opening a PR in AbooSalh/asaleh-dev: issue-first branches and PRs, Astro MDX System Design Document (SDD) structure, the single-source metrics registry (<Metric id=\"...\" />), diagrams.md checks, humanizer gates, personal-os public-data sync hygiene, and the Definition of Done."
---

# asaleh-dev delivery workflow

`AGENTS.md` is the single source of truth. This skill turns its rules into the repeatable workflow for every issue and PR in `AbooSalh/asaleh-dev`. If anything here disagrees with `AGENTS.md`, stop and follow `AGENTS.md`.

## 1. Issue-first Git workflow (never push to `main`)

1. Pick an **unblocked** sub-issue from [the Project V2 board](https://github.com/users/AbooSalh/projects/1) and its milestone (`M0`–`M5`). Inspect its native dependencies before starting:
   ```bash
   gh issue view <issue-id> -R AbooSalh/asaleh-dev
   ~/.gemini/config/skills/github-workflow-hygiene/scripts/link_issue_dependency.sh --repo AbooSalh/asaleh-dev --list <issue-id>
   ```
   If a dependency is not actually merged, do not start the blocked work; either finish the blocker or ask the owner. Never bypass a native `blocked_by` link by editing issue bodies.
2. Branch off an up-to-date `main`:
   ```bash
   git switch main && git pull --ff-only
   git switch -c <type>/<issue-id>-<short-slug>
   ```
   Use `<type>` from: `feat`, `fix`, `docs`, `design`, `content`, `infra`, `ci`, `refactor`, `chore`, `test` (for example `chore/41-ai-agentic-setup`, `docs/7-adr-001-stack-ia`, `content/21-sdd-01`).
3. Commit with **Conventional Commits**: `<type>(<scope>): <imperative summary>`. Under 72 characters, lowercase, imperative, no trailing period. Keep commits focused; do not dump unrelated files.
4. Before pushing, run the local hygiene gate:
   ```bash
   ~/.gemini/config/skills/github-workflow-hygiene/scripts/check_hygiene.sh --dir .
   ```
   This scans with Gitleaks, blocks tracked `.env` files, and runs ShellCheck/Hadolint/Compose checks when relevant.
5. Push the branch and open a PR targeting `main` that includes `Closes #<issue-id>` in the body, fills `.github/PULL_REQUEST_TEMPLATE.md`, and attaches measured verification evidence. Never merge until **`Hygiene & Secret Scan`** is green and the PR template checklist is honestly complete.
6. Keep PRs small and focused. Native sub-issues and `blocked_by` links are updated only on GitHub, never by rewriting history or force-pushing `main`.

When you need a new dependency link between two issues:
```bash
~/.gemini/config/skills/github-workflow-hygiene/scripts/link_issue_dependency.sh <blocked-issue> <blocker-issue> [more-blockers...]
```

## 2. Astro MDX content structure

Once the scaffold (#10) lands, content lives in Zod-validated Astro Content Collections. Never edit generated schema outputs by hand and never add a frontmatter field that Zod does not declare.

### System Design Documents (`src/content/systems/<slug>.mdx`)

Frontmatter must match the `systems` schema from #18: `title`, `slug`, `docId` (`SDD-01`…), `status` (`Production` | `Academic MVP` | `Infrastructure`), `date`, `role`, `stack[]`, `summary`, optional `liveUrl`, optional `repoUrl`, `featured`, `order`, plus any schema-approved metric summary fields. Keep production URLs and doc IDs exact.

Body template (RFC-style, `65ch` prose with sticky TOC on desktop):

```mdx
## Context & Constraints
<!-- Real business or operational constraints; no fabricated numbers. -->

## Architecture
<!-- 1-3 focused diagrams, each with a single-idea caption + <DiagramFrame>. -->

## Trade-offs
<!-- <TradeoffTable /> comparing Option A vs. Option B; state consequences honestly. -->

## Verification & Load Numbers
<!-- <MetricStrip ids={["..."]} /> or inline <Metric id="..." /> only. -->

## What I'd Change Next
<!-- Honest scale retrospective, not a feature wish-list. -->
```

Rules:
- Every displayed number in MDX comes from a registry ID via `<Metric id="..." />` or `<MetricStrip />` — never hardcode a metric in prose, frontmatter, or JSX.
- Every architectural claim maps to a real system or a labeled academic MVP; when something is unverified state that explicitly.
- Run `humanizer` on the prose before opening the PR. Default voice: direct, technical, calm engineer; no hype adjectives, no generic AI cadence, no emoji bullets.

### Blog posts (`src/content/blog/<slug>.mdx`)

Follow #25: `title`, `description`, `publishedAt`, optional `updatedAt`, `tags` from the enum (`Architecture`, `DevOps`, `Agentic AI`, `Homelab`, `Backend`), `draft` boolean. Use Shiki code blocks, `65ch` measure, honest dates, and a humanized narrative. Drafts are excluded from production builds and `/rss.xml`.

### Reading shelf (`src/content/reading/<slug>.mdx`)

Follow #29: `title`, `author`, `kind` (`Book` | `Paper`), `year`, `status` (`Read` | `Reading` | `Notes`), `topics[]`, `oneLineTakeaway`, optional `sourceUrl`, `hasNotes`. Never mark something `Read` unless it was actually completed; `Reading` and `Notes` are honest states.

## 3. Metrics registry (single source of truth)

`src/data/metrics.json` is the only place numeric proof lives. `src/lib/metrics.ts` validates it at build time with Zod. Required per-metric shape:

```json
{
  "id": "k6-soak-220-vus",
  "value": 220,
  "unit": "VUs",
  "scope": "2-hour k6 soak test, Paradise Sharm Tours",
  "kind": "benchmark",
  "method": "k6 stress/soak run against staging; see SDD-01",
  "asOf": "2025-11"
}
```

- `kind: "benchmark"` — a dated point-in-time test result (k6 run, Lighthouse score, algorithm benchmark). It is proof at that date; it never triggers the staleness warning.
- `kind: "operational"` — a live/snapshot operational figure (MAU, tracked users, uptime). It goes stale and must be refreshed; `scripts/check-metrics-freshness.mjs` warns (build-time) when `asOf` is older than **120 days**. Refresh stale operational metrics from a new sanitized `personal-os` export rather than silently re-dating them.
- `asOf` is `YYYY-MM` for the method/run date. Never invent it; tie it to the actual run or export.
- `method` names how the number was produced; `scope` names the system/context.
- Unknown `<Metric id="..." />` references must fail `pnpm check` / `pnpm build` at compile time. Fix the ID or add the verified metric — never bypass the check.
- Every rendered metric shows provenance (method + `asOf`) and uses `tabular-nums`.

## 4. Diagram standard (`diagrams.md`) — author + PR checklist

Every architecture diagram is a hand-authored semantic inline SVG component consuming ADR-002 CSS custom properties, wrapped in `<DiagramFrame>` with a single-idea caption, optional reading key, and keyboard-accessible zoom lightbox. Custom-themed Mermaid (`theme: base`, `themeVariables` mapped to CSS tokens) is an optional authoring reference only: never a client-side bundle, committed output, or a headless Chromium/Playwright build dependency.

Check each diagram before opening a PR:

- [ ] `1` single idea; caption states it. Figure number present.
- [ ] `<= 12–15` boxes (aim `<= 12` on mobile-readable SDDs); split larger systems into a Level-0 overview + subsystem diagrams.
- [ ] One direction only (`LR` for data flow/sequence, `TB` for hierarchy).
- [ ] Orthogonal connector routing at `90°` (arrowhead marker geometry exempt); snapped to a `10px` grid; equal heights per row / widths per column.
- [ ] Every edge has a verb label in the arrow direction (`routes`, `validates`, `emits`).
- [ ] Max 3 colours: `--ink`, `--ink-muted`, `--accent-structure`. No fourth colour, no gradients, no drop shadows, no glass, no 3D/sketch.
- [ ] Fills: none or one `8%` tint max; no solid dark box with reversed text.
- [ ] SVG includes `aria-label` + `<title>`/`<desc>`; word labels use `--font-reading`, numerals use `--font-mono` with `tabular-nums`; labels `>= 12px` at rendered container width; no raster or design-tool exports; zero Mermaid bundle or headless renderer in CI.
- [ ] Light and dark themes both verified; `<DiagramFrame>` opens/closes by keyboard (`Enter`/`Space`, `Esc`) and restores focus; close target `44×44px`.

## 5. `personal-os` sync & privacy hygiene

`personal-os` is the **private** source of truth. Only sanitized output may enter this public repo:

- Prefer `scripts/sync-from-personal-os.mjs` (once #15 lands) reading `../personal-os/exports/public-data.json` or `PERSONAL_OS_PATH`; it strips disallowed PII and writes `src/data/profile.json`.
- When refreshing from `personal-os`, inspect `exports/public-data.json` and diff the result. Never copy `freelance/`, `career/`, private notes, client names/fees, phone numbers, private emails, internal IPs/hostnames, tokens, or `.env` files.
- Portraits come only from `personal-os/brand/assets/profile-headshot-1x1.jpg` and `hero-portrait-4x5.jpg` into `src/assets/images/` with explicit dimensions; do not copy unreviewed brand assets.
- Cross-check every number in `src/data/metrics.json` and content against `public-data.json`. If a number is absent or unverified, omit the claim or label it as unverified — never fabricate.
- Run `check_hygiene.sh --dir .` before pushing. If a secret ever reaches a commit, treat it as exposed: rotate it, remove it, and confirm Gitleaks is clean.

## 6. Exact verification commands

Run at minimum:

```bash
# Always (local hygiene + secret scan + shell/docker checks)
~/.gemini/config/skills/github-workflow-hygiene/scripts/check_hygiene.sh --dir .

# Once the Astro scaffold exists (#10)
pnpm install --frozen-lockfile
pnpm check        # astro check / TypeScript strict
pnpm build        # Zod content schemas, MDX, static prerender

# Once the metrics freshness script exists (#15)
node scripts/check-metrics-freshness.mjs
```

Visible changes additionally require screenshots of the built site at `320px`, `768px`, and `1440px` in **both** light and dark themes, a keyboard focus check, and rendered contrast measurements. Run the `review-round` skill (Tier 0 → design reviewer → fixes → delta check) before requesting merge.

## 7. PR evidence checklist

- [ ] Branch is `<type>/<issue-id>-<short-slug>`; PR body has `Closes #<issue-id>`.
- [ ] `check_hygiene.sh --dir .` passed and CI `Hygiene & Secret Scan` is green.
- [ ] `pnpm check` + `pnpm build` passed once scaffold exists; SDD/metric changes ran freshness check.
- [ ] UI changes: screenshots at `320/768/1440px` light + dark, no horizontal scroll at `320px`, `16px` body floor, `44×44px` targets, visible `2px` focus ring, WCAG AA contrast, all touched states tested.
- [ ] Diagram changes: every item in §4 checked and stated in the PR.
- [ ] Prose passed `humanizer`; metrics come from `src/data/metrics.json` via `<Metric>`; no secrets or private `personal-os` data.
- [ ] Review findings (blocker/should) fixed; remaining open items are listed honestly.
