# Design reviewer brief (fill the blanks; keep it under 40 lines)

Role: design reviewer (read-only). Post nothing to GitHub. Follow `.claude/agents/design-reviewer.md`.
Task type and environment: <web page / component / SDD / diagram / chart / OG card>; public portfolio `asaleh.dev`; rules: `AGENTS.md`, `docs/design-system/ADR-002-tokens-and-typography.md`, `docs/design-system/ADR-003-diagram-standard.md`, `.claude/skills/visual-design-system/`.
Request in the owner's words: <one or two sentences>.
Artifact: <repo, branch, commit, preview URL, absolute screenshot paths>. Last reviewed commit: <sha or "none: first review">.
Round: <1 full | 2 delta>. Earlier findings to check (id: one line each): <list or "none">.
Viewports and themes: `320px`, `768px`, `1440px`; light and dark. <list any widths/themes that are out of scope>.
Owner's waivers (do not report): <e.g. approved Warm Paper register; a section deferred to a later milestone>.
Out of scope: <what not to review>.
Output: verdict, then defects only (severity, where, rule violated, measured evidence, concrete fix), <600 words (delta) / <1100 words (first review); end with "verified: N items (kinds)".

## Extra lines for rendered web / diagram artifacts

Rendered artifact: <absolute screenshot paths at 320/768/1440 light + dark; preview URL; built at commit/time>.
Medium and reader: <recruiter / staff engineer / freelance founder>; <time budget>.
Floors to apply: `16px` body minimum, `14px` secondary, `12px` caption floor; `60–75ch` measure; `44×44px` targets; `2px` focus ring; WCAG 2.1 AA `>= 4.5:1` text and `>= 3:1` UI boundaries/focus rings; tabular numerals in KPIs/tables/diagrams.
Token register: Warm Paper Technical Spec (light primary + derived dark). Do not invent colours.
Diagrams: max `12–15` boxes, one direction (`LR`/`TB`), 90° orthogonal routing, 10px grid, verb-labelled edges, max 3 colours (`--ink`, `--ink-muted`, `--accent-structure`), 8% tint max, no gradients/drop shadows/solid reversed stacks, single-idea caption, `<DiagramFrame>` zoom + keyboard + `aria-label`/`<title>`/`<desc>`, light/dark tokens.
Report per finding: the page/screen, viewport + theme, measured value (px, contrast ratio, box count, overflow), and the rule from `visual-design-system` / `diagrams.md`.
