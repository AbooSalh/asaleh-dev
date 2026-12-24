# CLAUDE.md — Claude Code Adapter (`asaleh.dev`)

**Read `AGENTS.md` first.** It is the single source of truth for identity, Warm Paper design tokens, typography, diagram rules, the metrics registry, Git/hygiene rules, verification commands, and Definition of Done. This file only points Claude Code at the repo-local skills and agent; it adds no competing rules.

## Repo-local skills (`.claude/skills/`)

| Skill | Load it when |
| :--- | :--- |
| `.claude/skills/asaleh-dev-delivery/SKILL.md` | Planning or shipping any issue/PR: branch naming, SDD/blog/reading content structure, metrics registry, `diagrams.md` checklist, `personal-os` sync hygiene, exact verification commands, PR evidence. |
| `.claude/skills/visual-design-system/SKILL.md` | Before producing or judging any page, component, form, typography/token change, chart, OG/social graphic, or diagram. References live in `.claude/skills/visual-design-system/references/`. |
| `.claude/skills/humanizer/SKILL.md` | Before shipping or reviewing prose (SDDs, blog posts, `/services`, `/about`, READMEs, outreach copy). |
| `.claude/skills/review-round/SKILL.md` | Before delivering any visible change. Orchestrates the tiered rendered design review and fixes. |

## Reviewer agent (`.claude/agents/`)

- `.claude/agents/design-reviewer.md` — read-only rendered design review for `asaleh.dev` pages and SVG/Mermaid diagrams. Give it the brief from `.claude/skills/review-round/brief-template.md`, screenshots/preview URL, and the diff — never your claims.

## Mirror for other agents

- `.agents/skills/*` are relative symlinks to `.claude/skills/*`; `.agents/agents/design-reviewer.md` mirrors `.claude/agents/design-reviewer.md`. Edit canonical files under `.claude/` only.

## Non-negotiables (pointer summary — `AGENTS.md` wins)

- Never push to `main`; branch `<type>/<issue-id>-<short-slug>`, Conventional Commits, PR with `Closes #<issue-id>`, green `Hygiene & Secret Scan`.
- Warm Paper Technical Spec tokens only; `16px` body floor; `60–75ch` measure; `44×44px` targets; `2px` focus ring; WCAG 2.1 AA light + derived dark.
- Diagrams: `<= 12–15` boxes, one direction, orthogonal 10px grid, verb-labelled edges, max 3 colours (`--ink`, `--ink-muted`, `--accent-structure`), 8% tint max, no gradients/shadows, `<DiagramFrame>` zoom.
- Metrics live in `src/data/metrics.json`; use `<Metric id="..." />` / `<MetricStrip />`; never hardcode numbers.
- Run `~/.gemini/config/skills/github-workflow-hygiene/scripts/check_hygiene.sh --dir .` before pushing; run `pnpm check && pnpm build` once the scaffold exists.
- Never commit secrets, real `.env` files, PII, or private `personal-os` data.
