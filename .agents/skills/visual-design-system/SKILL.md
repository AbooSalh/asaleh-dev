---
name: visual-design-system
description: "Use before producing or judging anything on asaleh.dev that is looked at rather than only read: Astro pages and components, System Design Documents, inline SVG architecture diagrams (Mermaid only as an optional authoring reference), charts, OG/social graphics, and any rendered document. Starts by choosing the artifact and form that fit the request, then applies the shared grid, type scale, Warm Paper colour meanings, hierarchy and restraint rules, per-medium limits, and the rule that a design claim is proved by rendering the artifact and measuring it. Use when the user says make it look designed, the layout is bad, redesign this, this chart is unreadable, or before opening any PR that changes visible UI or diagrams."
---

# Visual design system

Design starts with a decision about the artifact, not with a font. A well-set page that answers the wrong question is a worse deliverable than three lines of chat.

> **Repo adaptation (`asaleh.dev`).** The locked register is the **Warm Paper Technical Spec** in `AGENTS.md` (and ADR-002 once merged): `--paper #FBFAF7`, `--surface #F3F1EC`, `--ink #16181D`, `--ink-muted #5C6169`, `--line #D8D3C8`, `--accent-structure #0F5B4E`, `--accent-signal #B5482B`, `--pass #2F6B4F`, plus `--brass` and `--data-grey` as marks only. Dark mode is derived and must independently pass WCAG 2.1 AA. Do not pick a new register. Primary medium is web UI (`references/web-ui.md`) plus SDD diagrams (`references/diagrams.md`), figures (`references/figures.md`), and OG/social graphics (`references/graphics.md`). View the rendered site at `320px`, `768px`, and `1440px` in both light and dark themes; use `references/core-verification.md` for proof. The PDF audit script is only for exported/print artifacts.

## 0. Choose the artifact first (before any visual rule)

Answer these four from the request, not from habit:

1. **What must the reader do after reading?** Decide, act, approve, study, cite, compare, or nothing at all (they only need the answer).
2. **Who reads it, and what do they already know?** Supervisor, examiner, client, teammate, the user in six months.
3. **How long will they spend on it?** Ten seconds, two minutes, twenty, an hour with a highlighter.
4. **What must they be able to find again?** One number, one recommendation, a section, a citation, a step.

The answers pick the medium and the form. `references/choosing-the-artifact.md` has the full table, the reading-time budgets and the no-artifact cases. The short version:

| The request is | The artifact is | Not |
|---|---|---|
| A question answered in a sentence | A chat answer, or one paragraph. No file. | a deck, a one-pager |
| One decision between two options | A short message: the two options, the trade-off, the recommendation | a comparison deck |
| Three to seven options compared | A table, or a short list with one line each | a chart, one slide per option |
| A number and its context | One sentence with the number and its source | a KPI dashboard |
| A process, a flow, a structure | A diagram | prose describing the diagram |
| A shape in the data: change, spread, ranking | A chart, when the shape is the point | a table of forty numbers |
| Exact values to be copied, checked or audited | A table | a chart |
| Work someone will study, mark or cite | A document: measure, contents, numbered sections, cross-references | a deck |
| Something read once, at speed, in a room | One dominant element per page or screen | a dense report |
| Instructions someone follows | Numbered steps, one action each | a narrative |
| The answer is "no", "not yet" or "it depends" | Say that in one line | any artifact |

**Every later number answers to this choice.** Page count, whether a figure earns its place, how many words a slide may hold, how wide the measure runs, whether a colour marks structure or decorates: each is justified from the content or it is removed. A choice you cannot justify from the content is decoration, and decoration is rejected.

## 0b. Then decide whether it earns a concept

Correct and quiet is the floor, not the ceiling. An artifact can carry an identity drawn from something close to its own idea: an animal, an object, a material, an era, a place, a film. That is the concept layer, and it is chosen after the artifact, never instead of it.

**Most artifacts get no concept at all.** The default for routine work is the core system, quiet and correct. A concept is justified when the artifact is read for persuasion, identity or occasion: a pitch, a portfolio piece, a launch, a defence, a handover, an annual report. It is not justified when it is read for reference, for speed or for compliance: a status update, a bug report, an incident write-up, a specification, a filing. Using a concept everywhere makes it meaningless.

A concept is derived, not decorated. Four elements, at real values, committed across every page or screen:

| Element | Fixes |
|---|---|
| Palette | paper, ink, one structure colour, one signal colour, one concept accent (marks or fills only) |
| Type | one display family with the concept's temperament, one reading family, one mono |
| Shape | corner radius, rule weight, one recurring form (an arc, a chamfer, a circle, a tear line) |
| Motif | one repeating mark, once per page or screen |

It is applied when the cover, the section openers, the figures, the diagrams and the icons all show the same four elements, so two pages side by side belong to each other with the text covered. It stays out of kitsch by count: one metaphor per artifact, one motif instance per page, one accent, and every floor in the twelve rules still holds. No literal character artwork, no trademarked asset, no borrowed logo: the identity is derived. If you cannot say the concept in one sentence to the person receiving the artifact, it is not a concept yet.

Method: `concepts.md`. Worked derivations: `concept-examples.md`.

The twelve rules below then bind the artifact you chose, with or without a concept.

## The twelve rules (all media, each one checkable)

1. **Geometry first.** Fix the canvas, the margins, the live area, the column count and the baseline before writing content, and write the numbers at the top of the build file. `core-layout.md`.
2. **Measure is a number.** Reading text runs 55-70 characters per line. A slide carries one claim and under 40 words. A figure carries its title, axis labels and series labels, nothing else.
3. **Three type roles, three families at most.** Display, reading, label-and-number. Each family has one job; a fourth family, or a role with no job, is removed. `core-type.md`.
4. **No type below the medium's floor.** 7 pt in print and inside a figure, 18 pt on a slide, 16 px for web body, 60 px for text in a 1280x720 thumbnail. Measure it from the render, not from the source.
5. **Colour marks structure or meaning.** One structure accent, one signal accent, one semantic pair, greys for data. Every colour in the file has a named job; a colour used once is decoration and is deleted. `core-colour.md`.
6. **Hierarchy from position, size and weight before colour.** If a third size level is needed to show the order, two ideas are competing in one place.
7. **One loud element per spread, slide or screen.** When two things compete, delete one. Restraint is a decision about what to leave out.
8. **Nothing sits off the grid** except deliberate furniture: margin-column figure numbers, folios, source lines.
9. **White space comes from the grid, not from luck.** A page ending 40% white is a break or float bug, not breathing room.
10. **Figures are drawn at final size.** Set the canvas to the printed or on-screen width in millimetres or pixels, at 100%, and never scale down.
11. **A design claim is proved by rendering the artifact and measuring it.** The CSS, the figsize, the font list in the build script and a build that exited 0 are not evidence. `core-verification.md`.
12. **Consistency is internal to the artifact.** Two figure widths, one caption pattern, one accent set, one caption size, across the whole file.

## Order of work

1. Choose the artifact and form (step 0) and whether it earns a concept (step 0b), and write both in one line: what it is, who reads it, how long they spend, what they must find, and the concept if there is one.
2. Freeze the content. Design does not rescue a document whose numbers are wrong; run the content review first.
3. Fix the geometry and write the numbers down.
4. Set the three roles and the scale.
5. Choose the register: display family, paper, ink, two accents. Record it at the top of the build file.
6. Set the running matter: cover, openers, running heads, folios, captions.
7. Draw the figures at final size, one at a time, checking each at 100%.
8. Set the maths as numbered display equations where the rule says so.
9. Build through the one script that owns the output.
10. Verify: run the audit, then look at every page, slide or screen as an image. Fix and repeat.

## Verify before you say done

    python .agents/skills/visual-design-system/scripts/audit_pdf.py FILE.pdf
    pdffonts FILE.pdf

- Every page, slide or screen looked at as an image at 110-150 dpi, at its real width.
- The smallest printed type named, with its page and its size.
- The font list read: a fallback family (DejaVu, Liberation, a Noto fallback) means the intended font did not land.
- Each figure's printed width and its smallest label size.
- No claim of the form "the font is X" or "the colour is Y" without the command that showed it.

## Stop doing

These are the defaults to stop producing. A concept may deliberately reuse one of them, once, as its motif: see `concepts.md` section 6, and state which and why in the build file.

| Tell | Do instead |
|---|---|
| Four bordered KPI cards with a coloured number | One number at display size, one line of context under it |
| A tinted callout with a left border on most pages | At most one per section, 8% tint, no border |
| Justified, hyphenated body copy at 100 characters | Ragged right, 55-70 characters, `hyphens: manual` |
| The renderer's default families (DejaVu, Times, Calibri, Arial) | A chosen pair from the register table |
| Library chart defaults, legend inside the plot | Explicit style, one accent, labels at the end of the series |
| Rounded pill badges for High / Medium / Low | A mono tag, or weight |
| Six-column tables | A list with a small metric block, or a diagram |
| Three levels of heading nesting | Two, then a run-in heading |
| Grey "Figure N." captions that restate the paragraph | A sentence title that says what to look at, plus a source line |
| Every slide: a title, bullets, a stock icon | One claim in the title, the evidence for it on the slide |
| Gradients, emoji icons, glass cards in UI | The product's tokens, or nothing |
| Emoji as bullets or status marks | A typographic mark, or a word |
| Centred body text | Left-aligned, or right-aligned throughout for Arabic |
| Pie charts over three slices, 3D, dual axes, rainbows | The form the data asks for (`figures.md`) |
| Drop shadows on flat document elements | A hairline, or space |
| A diagram with fifteen boxes and no reading key | Two diagrams, each with one idea, each with a key |

## Mixed media

A report with figures takes `documents.md` for the page and `figures.md` for each chart. The figure's width comes from the page grid, and its type sizes come from the page's scale rather than from the plotting library's defaults.

A deck that reuses a report's chart redraws it at slide width with the slide's type sizes. Scaling the report figure up doubles its hairlines, and it puts a document's worth of detail on one screen.

## References

| File | Read when |
|---|---|
| `choosing-the-artifact.md` | Before anything else: request to artifact, reading budgets, the no-artifact cases, the fit test |
| `concepts.md` | Whether the artifact earns a concept, how to derive and apply one, and the limits that keep it from kitsch |
| `concept-examples.md` | Five worked derivations: a duck, a bat signal, board-formed concrete, a 1970s technical manual, a boarding pass |
| `core-layout.md` | Grid, margins, measure, baseline, page breaks, vertical rhythm |
| `core-type.md` | Scale, roles, families, features, RTL and Arabic |
| `core-colour.md` | The register, hex values, what each colour may mark, contrast |
| `core-verification.md` | How to prove a design claim in each medium |
| `documents.md` | PDF and HTML reports, papers, specs, theses |
| `slides.md` | Decks, talks, defences, pitches |
| `diagrams.md` | UML, architecture, flow, draw.io, Mermaid, PlantUML |
| `figures.md` | Charts, plots, dashboard panels, table-as-figure |
| `mathematics.md` | Display equations, numbering, symbols, units |
| `web-ui.md` | Pages, app screens, components, forms |
| `graphics.md` | Channel posts, thumbnails, stories, video graphics |
| `production-weasyprint.md` | The HTML/CSS to PDF pipeline |
| `production-latex.md` | The LaTeX pipeline |
| `worked-example.md` | One real report, end to end, with the numbers and the rule each one serves |
