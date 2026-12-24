---
name: review-round
description: "Run the repo-local rendered design review on finished visible work (pages, components, SDD diagrams, charts, OG cards), then fix and re-verify in tiers. Use after any PR that changes UI, design tokens, typography, or architecture diagrams, or when the user says review it, design review, or final visual review."
---

# Review round (tiered, repo-local)

The reviewer is `.agents/agents/design-reviewer.md` (read-only, fresh context). It judges the **rendered** artifact — screenshots of the built site at `320px`, `768px`, and `1440px` in light and dark themes, plus computed styles and diagram output — never the source alone.

Read `AGENTS.md` first. It is the single source of truth for tokens, diagram rules, and PR gates. This skill only orchestrates the review.

## Tier 0 — mechanical gate (run before any reviewer)

Fix what these report before spending reviewer time:

1. `~/.gemini/config/skills/github-workflow-hygiene/scripts/check_hygiene.sh --dir .`
2. Once the Astro scaffold exists (#10): `pnpm check && pnpm build`. For SDD/metric changes, also run `node scripts/check-metrics-freshness.mjs`.
3. For visible changes: render the site and capture screenshots at `320px`, `768px`, and `1440px` in **both** light and dark themes. Confirm there is no horizontal page scroll at `320px`, keyboard focus rings are visible, and every state the diff touches can be triggered (empty, loading, error, success, disabled, long content).
4. For diagrams: verify the inline SVG output against the checklist in `asaleh-dev-delivery` and `visual-design-system/references/diagrams.md` (box count, single direction, orthogonal connector routing, verb labels, max 3 tokens, label font roles, caption, lightbox keyboard behavior, light/dark rendering, no Mermaid renderer or raster/design-tool export).
5. For any exported PDF/print artifact only: `python .agents/skills/visual-design-system/scripts/audit_pdf.py FILE.pdf` and `pdffonts FILE.pdf`. Web pages are proven by screenshots + computed styles, not by the audit PDF script.

## Tier 1 — first review of a new visible artifact

1. Build and serve the site (or prepare the preview URL and screenshots) so it can be inspected. Give absolute paths to screenshots and/or a running preview URL.
2. Write ONE brief from `.agents/skills/review-round/brief-template.md` (fill the blanks; give paths, do not paste long rules).
3. Dispatch a fresh subagent/worker with the brief and the instructions in `.agents/agents/design-reviewer.md`. Do not reuse a long-running author context for the review.
4. Wait for the verdict. Consolidate findings, verify each against the rendered file or screenshot, and fix **blocker** and **should** items. A finding that needs the owner's decision is listed, not silently decided.
5. Re-run Tier 0 after fixes.

## Tier 2 — delta review after fixes

Give the reviewer only:
- last reviewed commit and `git diff <commit>..HEAD` (or the list of changed pages/components/diagrams),
- the changed screenshots at `320/768/1440` in both themes,
- the earlier findings as a checklist with FIXED / PARTLY / NOT FIXED and one line of evidence each.

Skip unchanged pages and diagrams. Report what remains open honestly.

## Tier 3 — final gate before merging

Run Tier 0 again. Confirm every blocker is fixed and no new console errors, broken links, overflow, contrast failures, or unreviewed diagram changes remain. Update the PR verification section with measured evidence.

## Fix order and rules

- Fix in this order: false claims and broken content, tokens/contrast/accessibility defects, layout and diagram geometry, wording. Rebuild after fixing.
- Reviewers return defects only in a fixed shape (severity, where, rule, fix) within the word limit in the brief.
- Reviewers check against the rendered artifact and the repo rules (`AGENTS.md`, `visual-design-system`, `diagrams.md`), never the author's summary. Ask for a verdict, never approval.
- Every visual finding needs evidence: page/screen width, measured px/pt/hex/contrast ratio, or a screenshot path. No generic praise or mood adjectives.
- Report honestly: what was fixed, what stays open and why, and which tiers ran.
- Small changes still need one rendered check at the three widths; do not skip the widths that the changed layout touches.
