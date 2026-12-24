# AGENTS.md — Engineering, Design & Delivery Contract (`asaleh.dev`)

This file is the **single source of truth** for every human and AI contributor working in `AbooSalh/asaleh-dev` (Antigravity, Claude Code, Codex, Orca workers, and future contributors). `CLAUDE.md`, `CONTRIBUTING.md`, `.github/` templates, and repo-local skills must not contradict it. If a tool-specific instruction conflicts with this file, follow this file.

---

## 1. Canonical Public Identity

- **Name:** Ahmed Saleh
- **Domain:** `https://asaleh.dev` (never use expired `abosaleh.site`)
- **GitHub:** `https://github.com/AbooSalh`
- **LinkedIn:** `https://www.linkedin.com/in/ahmed-saleh-swe/`
- **Email:** `a.saleh.dev@gmail.com` (never commit personal phone numbers, private emails, or private `personal-os` notes)
- **LeetCode:** `https://leetcode.com/u/Unix69/`
- **Location:** Alexandria, Egypt (AIU B.Sc. Computer Science, ABET-accredited, graduating May 2027)

---

## 2. Repo-Local AI Skills & Agent Routing

Repo-local skills live canonically in `.agents/skills/` — the universal folder for Codex, Antigravity, Orca, Claude Code, and other agents. Claude Code discovers the same files through relative compatibility symlinks in `.claude/skills/` (and `.claude/agents/`). Reviewer agents live canonically in `.agents/agents/`. Read the matching skill **before** starting that kind of work; `AGENTS.md` still wins.

| When the task is… | Load / use | Where |
| :--- | :--- | :--- |
| Any UI, page, component, form, typography, token, chart, OG/social graphic | `visual-design-system` | `.agents/skills/visual-design-system/SKILL.md` |
| Any architecture diagram (inline SVG, optional Mermaid reference), `<DiagramFrame>` | `visual-design-system` → `references/diagrams.md` + §4 below | `.agents/skills/visual-design-system/references/diagrams.md` |
| Writing/editing prose: SDDs, blog posts, `/services`, `/about`, READMEs, outreach copy | `humanizer` | `.agents/skills/humanizer/SKILL.md` |
| Planning/authoring an SDD, blog post, metric change, issue, branch, or PR in this repo | `asaleh-dev-delivery` | `.agents/skills/asaleh-dev-delivery/SKILL.md` |
| Any visible diff (UI, layout, tokens, diagrams) before opening/merging a PR | `review-round` → `design-reviewer` (read-only, fresh context) | `.agents/skills/review-round/SKILL.md`, `.agents/agents/design-reviewer.md` |

Rules:
- Skills are instructions, not optional references. If a task matches a row, load the skill and state the verdict/findings in your final report.
- Do not edit `.claude/skills/*` or `.claude/agents/*` symlinks directly; edit the canonical files under `.agents/skills/` or `.agents/agents/`.
- A design claim is only valid when measured on the rendered site (screenshots + computed styles), not inferred from source.
- `CLAUDE.md` is a thin adapter pointing here; it adds no conflicting rules.

---

## 3. Visual Design System Contract (Warm Paper Technical Spec)

Every color, spacing step, radius, motion duration, and type size must live in CSS tokens — never raw hex values or ad-hoc pixel numbers inside components. `docs/design-system/ADR-002-tokens-and-typography.md` (Issue #8) locks the exact token file values.

### Primary Light Register (Default)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--paper` | `#FBFAF7` | Page canvas |
| `--surface` | `#F3F1EC` | Subtle callout / code surface (8% tint max) |
| `--ink` | `#16181D` | Primary text, primary diagram strokes (17.01:1 on paper) |
| `--ink-muted` | `#5C6169` | Captions, metadata, secondary axis/diagram context (5.97:1) |
| `--line` | `#D8D3C8` | 1px hairlines, table rules, dividers (never text) |
| `--accent-structure` | `#0F5B4E` | Section numerals, links, active rules, diagram critical path (7.66:1) |
| `--accent-signal` | `#B5482B` | At most ONE signal callout/warning per viewport (5.12:1) |
| `--pass` | `#2F6B4F` | Verified passing checks/metrics (paired with label/symbol, never color alone) |
| `--warn` | `#B5482B` | Warning / trade-off limit |
| `--brass` | `#C9A227` | Non-text mark only, max twice per page |
| `--data-grey` | `#B9B4A9` | De-emphasised context marks only (never text) |

### Derived Dark Register (Toggle)
- Must preserve WCAG 2.1 AA contrast (`>= 4.5:1` body text, `>= 3:1` UI boundaries and focus rings) with its own light muted ink (never reuse `#5C6169` on dark surfaces).
- Theme is resolved before first paint (zero FOUC), defaults to light, honors persisted choice and `prefers-color-scheme`, and respects `prefers-reduced-motion`.

### Retired Anti-Patterns (Strictly Forbidden)
- `#4338CA` default purple, `#64748B` / `#CBD5E1` generic framework greys, neon pill badges
- Background gradients, glassmorphism cards, drop shadows on flat editorial elements, emoji bullets
- Raw hex colors inside components, unverified placeholder metrics, "coming soon" dead sections

---

## 4. Typography, Web UI & Diagram Rules

### Typography & Web UI
- **Self-hosted `.woff2` fonts only** (no external CDN font links in production): Display + Reading + Mono (tabular figures `font-variant-numeric: tabular-nums` in all tables, KPIs, and diagrams).
- **Floors:** `16px` body minimum (1.5–1.6 line height, `60–75ch` reading measure), `14px` secondary, `12px` absolute floor for captions/timestamps. No type below the floor.
- **Accessibility & states:** `44x44px` minimum hit targets, `2px` visible focus ring (`offset 2px`), `prefers-reduced-motion` respected, and every interactive view implements Empty, Loading, Error, Success, Disabled, and Long-Content states. Never colour-only meaning (pair pass/warn with a word or symbol).
- **Responsive:** verify rendered output at `320px`, `768px`, and `1440px` in both light and dark themes; zero horizontal page scroll at `320px` (tables/code scroll or stack inside their own container).
- Full medium rules: `.agents/skills/visual-design-system/references/web-ui.md`.

### Diagram Standard (`diagrams.md`, ADR-003)
- **Format:** Hand-authored semantic inline `<svg>` components consuming ADR-002 CSS custom properties, inside a click-to-zoom `<DiagramFrame>` lightbox with a caption stating the single idea. Custom-themed Mermaid (`theme: base` + token-mapped `themeVariables`) is an optional authoring reference only. Zero client-side Mermaid bundle, no headless Chromium in CI, no raster or design-tool exports.
- **Canvas limit:** Max `12–15` boxes per diagram. Split larger architectures into Level-0 overview + focused subsystem diagrams.
- **Geometry:** Single flow direction (`LR` for data flow/sequence, `TB` for hierarchy), `90°` orthogonal connector routing (arrowhead marker geometry exempt), snapped to a `10px` grid, equal heights per row / widths per column.
- **Semantics & restraint:** Every edge carries a verb label (`routes`, `validates`, `emits`). Maximum **3 colors** (`--ink`, `--ink-muted`, `--accent-structure`). No solid filled boxes with reversed text (`8%` tint max for subject subsystem), no gradients, no drop shadows, no sketch style.
- **Accessibility:** SVG includes `aria-label` + `<title>`/`<desc>`; word labels use `--font-reading`, numerals use `--font-mono` with `tabular-nums`; labels `>= 12px` at container width; lightbox opens/closes with keyboard (`Enter`/`Space`, `Esc`), restores focus, and has a `44x44px` close target.
- Full rules + verification: `.agents/skills/visual-design-system/references/diagrams.md`.

---

## 5. Metrics Registry (Single Source of Truth)

All numeric proof lives in **`src/data/metrics.json`**, validated at build time by Zod in `src/lib/metrics.ts`. MDX never hardcodes a metric; use `<Metric id="..." />` or `<MetricStrip />`.

Required metric object:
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

- `kind: "benchmark"` — dated point-in-time test result (k6, Lighthouse, algorithm benchmark). Never triggers staleness warnings.
- `kind: "operational"` — live/snapshot operational number (MAU, tracked users). Must be refreshed; `scripts/check-metrics-freshness.mjs` emits a build-time warning if `asOf` is older than **120 days** (only for `operational`; never for `benchmark`).
- `asOf` is `YYYY-MM` and must be the actual run/export date — never invented or silently bumped.
- Every metric displays its `method` + `asOf` provenance; `tabular-nums` always. Unknown `<Metric id>` fails `pnpm check` / `pnpm build` at compile time.
- Source of truth upstream: sanitized `personal-os/exports/public-data.json` (never private `personal-os` files). No fabricated claims; if unverified, omit or label it explicitly.

---

## 6. Git, Issue-First Workflow & Hygiene

- **Never push directly to `main`.** Branch protection requires a PR, passing **`Hygiene & Secret Scan`** CI, and review.
- Every change starts from a tracked GitHub Issue on the Project V2 board. Respect native `blocked_by` links; do not start blocked work.
- Branch naming: `<type>/<issue-id>-<short-slug>` (e.g., `chore/41-ai-agentic-setup`, `docs/7-adr-001-stack-ia`, `feat/12-token-engine`). Allowed types: `feat`, `fix`, `docs`, `design`, `content`, `infra`, `ci`, `refactor`, `chore`, `test`.
- **Conventional Commits:** `<type>(<scope>): <imperative summary>`, lowercase, under 72 characters, no trailing period.
- Open a PR with `Closes #<issue-id>`, fill `.github/PULL_REQUEST_TEMPLATE.md`, and attach verification evidence.
- Never commit secrets, real `.env` files, `.pem`/`.key` files, or private `personal-os` data. If a secret reaches a commit, treat it as exposed and rotate it.
- Full contributor workflow and dependency commands: `CONTRIBUTING.md`. Delivery checklist skill: `.agents/skills/asaleh-dev-delivery/SKILL.md`.

---

## 7. Verification Commands (Exact)

Run before pushing every branch:

```bash
# Local repo hygiene: tracked .env guard, Gitleaks, ShellCheck, Hadolint, Compose config
~/.gemini/config/skills/github-workflow-hygiene/scripts/check_hygiene.sh --dir .
```

Once the Astro scaffold lands (Issue #10):

```bash
pnpm install --frozen-lockfile
pnpm check                  # astro check + strict TypeScript
pnpm build                  # Zod content schemas, MDX, static prerender
node scripts/check-metrics-freshness.mjs   # once Issue #15 lands
```

For **any visible UI or diagram change**, also:
- Render/serve the built site and inspect screenshots at `320px`, `768px`, `1440px` in **both** light and dark themes.
- Check keyboard traversal/focus rings, WCAG AA contrast on rendered colours, and every touched state (empty/loading/error/success/disabled/long content).
- Run the `review-round` skill and pass the brief to `design-reviewer`; fix all blocker/should findings.
- For diagrams, complete the checklist in `.agents/skills/asaleh-dev-delivery/SKILL.md` §4.

For docs/governance-only PRs (before the scaffold exists): validate YAML frontmatter/issue forms, verify every relative link/path resolves, and run `check_hygiene.sh`.

---

## 8. Definition of Done

A change is done only when all applicable boxes are true:

- [ ] Tracked by an unblocked GitHub Issue; branch named `<type>/<issue-id>-<short-slug>`; PR body includes `Closes #<issue-id>`.
- [ ] Conventional Commit(s); no direct push to `main`.
- [ ] `check_hygiene.sh --dir .` passed and GitHub Actions **`Hygiene & Secret Scan`** is green.
- [ ] `pnpm check` + `pnpm build` pass once the scaffold exists; invalid Zod frontmatter or unknown metric IDs fail the build rather than being bypassed.
- [ ] Metrics come from `src/data/metrics.json` via `<Metric>`/`<MetricStrip>`; provenance `method` + `asOf` shown; stale `operational` metrics (>120 days) refreshed or explicitly addressed.
- [ ] Prose passed `humanizer`; no AI clichés, hype adjectives, emoji bullets, or fabricated claims.
- [ ] UI changes verified at `320/768/1440px` in light + dark, lightbox/keyboard/focus/contrast checked, and `design-reviewer` findings resolved.
- [ ] Diagram changes satisfy §4 / `diagrams.md` and include caption, accessibility metadata, and zoom behavior.
- [ ] No secrets, `.env` files, PII, private emails/phone numbers, or private `personal-os` files committed.
