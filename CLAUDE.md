# CLAUDE.md — Claude Code Adapter (`asaleh.dev`)

**Read `AGENTS.md` first.** It is the single source of truth for identity, Warm Paper design tokens, typography, diagram rules, the metrics registry, Git/hygiene rules, verification commands, and Definition of Done. This file only points Claude Code at the repo-local skills and agent; it adds no competing rules.

## Repo-local skills (`.agents/skills/`)

| Skill | Load it when |
| :--- | :--- |
| `.agents/skills/asaleh-dev-delivery/SKILL.md` | Planning or shipping any issue/PR: branch naming, SDD/blog/reading content structure, metrics registry, `diagrams.md` checklist, `personal-os` sync hygiene, exact verification commands, PR evidence. |
| `.agents/skills/visual-design-system/SKILL.md` | Before producing or judging any page, component, form, typography/token change, chart, OG/social graphic, or diagram. References live in `.agents/skills/visual-design-system/references/`. |
| `.agents/skills/humanizer/SKILL.md` | Before shipping or reviewing prose (SDDs, blog posts, `/services`, `/about`, READMEs, outreach copy). |
| `.agents/skills/review-round/SKILL.md` | Before delivering any visible change. Orchestrates the tiered rendered design review and fixes. |

## Reviewer agent (`.agents/agents/`)

- `.agents/agents/design-reviewer.md` — read-only rendered design review for `asaleh.dev` pages and inline SVG diagrams. Give it the brief from `.agents/skills/review-round/brief-template.md`, screenshots/preview URL, and the diff — never your claims.

## Canonical skills & agent sources (`.agents/`)

This repo stores canonical skills in `.agents/skills/` so every agent (Claude Code, Codex, Antigravity, Orca) reads one source of truth.

- Claude Code discovers them via relative symlinks: `.claude/skills/<name>` → `../../.agents/skills/<name>` and `.claude/agents/design-reviewer.md` → `../../.agents/agents/design-reviewer.md`.
- Edit canonical files under `.agents/` only; never replace the `.claude/` compatibility symlinks with copies.
- See `.agents/README.md` for the layout. `AGENTS.md` remains the single source of truth for rules.

## Non-negotiables (pointer summary — `AGENTS.md` wins)

- Never push to `main`; branch `<type>/<issue-id>-<short-slug>`, Conventional Commits, PR with `Closes #<issue-id>`, green `Hygiene & Secret Scan`.
- Warm Paper Technical Spec tokens only; `16px` body floor; `60–75ch` measure; `44×44px` targets; `2px` focus ring; WCAG 2.1 AA light + derived dark.
- Diagrams: hand-authored inline SVG, `<= 12–15` boxes, one direction, orthogonal `10px` grid (arrowhead markers exempt), verb-labelled edges, max 3 colours (`--ink`, `--ink-muted`, `--accent-structure`), 8% tint max, no gradients/shadows, `<DiagramFrame>` zoom; Mermaid optional authoring reference only.
- Metrics live in `src/data/metrics.json`; use `<Metric id="..." />` / `<MetricStrip />`; never hardcode numbers.
- Run `~/.gemini/config/skills/github-workflow-hygiene/scripts/check_hygiene.sh --dir .` before pushing; run `pnpm check && pnpm build` once the scaffold exists.
- Never commit secrets, real `.env` files, PII, or private `personal-os` data.
