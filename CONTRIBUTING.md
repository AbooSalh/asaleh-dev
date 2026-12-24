# Contributing to `asaleh.dev`

This repository ships in public and is maintained issue-first. Every change — code, content, design tokens, diagrams, governance, or CI — starts from a tracked GitHub Issue and lands through a Pull Request on `main`. `AGENTS.md` is the single source of truth for engineering and visual rules; this guide covers the contributor workflow.

## 1. Ground Rules

- **Never push directly to `main`.** Branch protection requires a PR and passing **`Hygiene & Secret Scan`** CI.
- Use a tracked issue on the [Project V2 board](https://github.com/users/AbooSalh/projects/1) and respect native `blocked_by` dependencies. Do not start work while its blocker is open unless the owner explicitly unblocks it.
- Keep PRs small and focused (aim for `< 400` lines where practical) so review stays fast.
- Never commit real secrets, real `.env` files, cloud credentials, `.pem`/`.key` files, private emails/phone numbers, internal hostnames/IPs, or private files from `personal-os`. Only sanitized public exports belong here.
- When an AI agent contributes, the author reviews and verifies the diff, screenshots, and commands before merging.

## 2. Issue-First Workflow

1. Pick an unblocked Sub-Issue on the active milestone (`M0`–`M5`) and read its acceptance criteria plus any linked ADRs/design docs.
2. Inspect native dependencies (read-only) before starting:
   ```bash
   gh issue view <issue-id> -R AbooSalh/asaleh-dev
   ~/.gemini/config/skills/github-workflow-hygiene/scripts/link_issue_dependency.sh \
     --repo AbooSalh/asaleh-dev --list <issue-id>
   ```
3. If a new dependency needs to be recorded, link it natively (never by editing issue text alone):
   ```bash
   ~/.gemini/config/skills/github-workflow-hygiene/scripts/link_issue_dependency.sh \
     <blocked-issue> <blocker-issue> [more-blockers...]
   ```
4. Create the issue using the matching form under `.github/ISSUE_TEMPLATE/`:
   - **System Design Doc (SDD)** for `/systems/[slug]` documents and diagrams.
   - **Blog Post** for `/blog/[slug]` engineering articles.
   - **Feature / Infra Task** for everything else (routes, components, CI, tokens, docs, ADRs, ops).
5. Open a branch off an up-to-date `main`:

```bash
git switch main && git pull --ff-only
git switch -c <type>/<issue-id>-<short-slug>
```

### Branch naming

Format: `<type>/<issue-id>-<short-slug>`

| Type | Use for | Example |
| :--- | :--- | :--- |
| `feat` | New route, component, engine, or capability | `feat/12-token-engine` |
| `fix` | Bug fix or correction | `fix/18-mobile-toc-overflow` |
| `docs` | ADRs, specs, governance, contributor docs | `docs/7-adr-001-stack-ia` |
| `design` | Tokens, typography, theme, layout systems | `design/13-woff2-font-stack` |
| `content` | SDDs, blog posts, reading notes, project ledger entries | `content/21-sdd-01` |
| `infra` | Cloudflare Pages, analytics, ops, deployment | `infra/34-umami-analytics` |
| `ci` | GitHub Actions workflows and automation | `ci/11-build-and-check` |
| `refactor` | Restructuring without behavior change | `refactor/25-content-collection` |
| `chore` | Governance rails, templates, dependency maintenance | `chore/41-ai-agentic-setup` |
| `test` | Verification suites, QA evidence, audits | `test/35-visual-a11y-audit` |

### Conventional Commits

Format: `<type>(<scope>): <imperative summary>`

- Subject under 72 characters, lowercase, imperative mood, no trailing period.
- Examples: `docs(adr): write ADR-002 token register`, `feat(diagrams): add DiagramFrame lightbox`, `infra(metrics): refresh operational metrics`.
- Avoid: `WIP`, `updates`, `final fix`, `stuff`.

## 3. Pull Requests

1. Push your branch and open a PR targeting `main`.
2. Use the PR title in Conventional Commit form and include `Closes #<issue-id>` in the body.
3. Fill `.github/PULL_REQUEST_TEMPLATE.md` completely, including the verification evidence and security/privacy self-check.
4. Confirm **`Hygiene & Secret Scan`** is green and, once the Astro scaffold lands (#10), that `Astro Build & Check` (`pnpm check` + `pnpm build`) passes.
5. Merge only after blockers are resolved, required review is complete, and CI is green. Delete the head branch after merge.

## 4. Local Verification Commands

Run the local hygiene gate before pushing any branch:

```bash
~/.gemini/config/skills/github-workflow-hygiene/scripts/check_hygiene.sh --dir .
```

It scans tracked `.env` files, runs Gitleaks, ShellCheck on `*.sh`, Hadolint on `Dockerfile*`, and validates `compose.yaml` when present.

Once the Astro workspace exists (#10):

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm build
node scripts/check-metrics-freshness.mjs   # once #15 lands
```

For governance/docs-only changes before the scaffold exists, also verify:
- YAML frontmatter in every skill/agent/workflow/template parses cleanly.
- Every relative Markdown link and referenced file path resolves.
- No private `personal-os` content, secrets, or stale placeholder metrics entered the repo.

## 5. Mandatory Visual & Diagram Verification

Any PR that changes visible UI, tokens, typography, layout, images, or diagrams must include measured evidence in the PR body — not just "looks good".

### For UI / page / component changes (`web-ui.md`)

- Screenshots of the built site at **`320px`**, **`768px`**, and **`1440px`** in **both light and dark themes**.
- Zero horizontal page scroll at `320px`; tables and code blocks scroll/stack inside their own container.
- Computed body type `>= 16px`, secondary `>= 14px`, captions `>= 12px`; prose measure `60–75ch`; `tabular-nums` in KPIs/tables/metrics.
- Keyboard pass: visible `2px` focus ring (`offset 2px`), `44×44px` targets, logical tab order, no focus traps; dialogs restore focus.
- Contrast measured on rendered colours: `>= 4.5:1` text, `>= 3:1` UI boundaries/icons/focus rings; pass/warn never colour-only.
- Every touched state exercised: Empty, Loading, Error, Success, Disabled, Long Content (and form inline errors/fallback where relevant).
- `prefers-reduced-motion` respected; zero console errors or broken internal links.
- Run the `review-round` skill with the `design-reviewer` agent and resolve blocker/should findings.

### For diagrams (`diagrams.md` / ADR-003)

- [ ] Hand-authored semantic inline `<svg>` component consuming ADR-002 tokens; optional Mermaid authoring reference only; zero client-side Mermaid bundle, no headless Chromium, no raster or design-tool exports.
- [ ] Max `12–15` boxes; split larger systems into Level-0 + subsystem diagrams.
- [ ] Single flow direction (`LR` data flow/sequence, `TB` hierarchy); `90°` orthogonal connector routing on a `10px` grid (arrowhead markers exempt).
- [ ] Every edge has a verb label; one diagram = one idea, stated in the caption.
- [ ] Max 3 colours (`--ink`, `--ink-muted`, `--accent-structure`); `8%` tint max; no gradients, drop shadows, glass, or solid reversed-text boxes.
- [ ] `<DiagramFrame>` click-to-zoom works by mouse and keyboard (`Enter`/`Space`, `Esc`, focus restored, `44×44px` close button).
- [ ] SVG has `aria-label` + `<title>`/`<desc>`; word labels use `--font-reading`, numerals use `--font-mono` with `tabular-nums`, labels `>= 12px` at container width; crisp in light and dark.
- [ ] Screenshots of the rendered diagram in both themes included in the PR.

## 6. Metrics & Content Provenance

- All displayed metrics come from `src/data/metrics.json` via `<Metric id="..." />` or `<MetricStrip />`. Never hardcode numbers in MDX/JSX.
- Each metric has `{ id, value, unit, scope, kind, method, asOf }`:
  - `kind: "benchmark"` — dated point-in-time run (never expires).
  - `kind: "operational"` — live/snapshot value; refresh when older than 120 days (`scripts/check-metrics-freshness.mjs` warns).
- Refresh data only from a sanitized `personal-os` export (`exports/public-data.json`), never private vault files. Every claim must be verifiable; label academic MVPs honestly.
- Run `humanizer` over new prose before submitting.
- Reading shelf statuses are honest: `Read` only when actually completed; otherwise `Reading` or `Notes`.

## 7. Security & Privacy Reporting

Do not open a public issue containing a secret or private data. If a secret has reached a commit, rotate it immediately and report it via the repo's security advisory link in `.github/ISSUE_TEMPLATE/config.yml`; remove the secret from history and confirm Gitleaks is clean before merging the fix.
