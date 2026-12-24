# Diagrams: UML, architecture, flow, draw.io, Mermaid, PlantUML

A diagram is for structure, sequence or flow. It is the wrong form for a list, a table of values, a schedule or a set of options, and most bad diagrams are one of those four wearing boxes.

**Notation is not this file's business.** Which boxes, interfaces, or sequence steps belong in a System Design Document comes from the SDD structure in `asaleh-dev-delivery` and the repo's `AGENTS.md`. This file governs the drawing: what goes on the canvas, where, how thick and how big. On `asaleh.dev`, the allowed diagram colours are `--ink`, `--ink-muted`, and `--accent-structure` only (max 3), and labels follow ADR-002: word labels use `--font-reading` and numerals use `--font-mono`.

> **asaleh.dev adaptation (ADR-003).** Production diagrams are hand-authored semantic inline `<svg>` components consuming ADR-002 custom properties and wrapped in `<DiagramFrame>` with a single-idea caption, optional reading key outside the canvas, and zoom lightbox. The draw.io, Mermaid, and PlantUML notes below are sketch-only references: do not commit their exports or add their renderers to the site or CI. Where tool notes and ADR-003 differ, ADR-003 wins.

## The canvas

| Medium | Width | Element limit | Smallest label | Smallest stroke |
|---|---|---|---|---|
| Document, full measure | 110.7 mm | 12 boxes or 15 edges | 7 pt | 0.75 pt |
| Document, margin column | 53.3 mm | 6 boxes | 7 pt | 0.75 pt |
| Slide | 300.7 mm live | 9 boxes | 18 pt | 1.5 pt |
| Screen | container width | 15 boxes, or paginate | 12 px | 1 px |

Above the limit, split: one diagram for the structure, one for the sequence that uses it. A diagram nobody can trace will not be read.

## Drawing rules

- **One direction.** Left to right for a sequence or a data flow; top to bottom for a hierarchy. Mixed directions on one canvas read as a tangle even when every edge is correct.
- **Orthogonal routing**, corners at 90 degrees, one bend between two boxes, and no crossing where a reorder avoids it.
- **One grid.** Snap every box and edge to a 2 mm (or 10 px) grid. Equal heights for boxes in a row; equal widths for boxes in a column.
- **Arrows carry the meaning**: every edge gets a verb or a multiplicity. An unlabelled edge is a question.
- **Three colours**: ink for structure, a muted grey for context that is not the subject, one accent for the path the reader should follow. No fourth colour, no gradients, no shadows, no 3D, no sketch style in a formal document.
- **Fills**: none, or one 8% tint for the subject subsystem. A box with a solid fill and reversed text is a slide, not a diagram.
- **One idea per diagram**, stated in its caption: "the predictor path from request to score", not "system architecture".
- **A reading key** for any diagram with more than one kind of arrow or box, in the margin column, not as a legend inside the canvas.

## Labels

- Box label: a noun, one to three words. If it needs a sentence, the box is carrying an explanation that belongs in the caption.
- Edge label: a verb phrase in the direction of the arrow ("returns", "calls", "is a"). UML multiplicities at the ends, not floating in the middle.
- No language types, no file paths, no internal ticket IDs in a diagram a reader outside the team will see.
- Numbers in a diagram use the number family, not the label family.

## Tools

**draw.io / diagrams.net (sketch-only on asaleh.dev)**

- Grid 10 px, snap on, guides on. Boxes 160 x 60 for a class, 200 x 60 for a subsystem, one size per row.
- Font 12 px in the editor prints at about 9 pt at full measure: check the rendered output, not the editor.
- No sketch or comic theme in a formal document. No shadow, no rounded corners unless the concept layer says so.
- On `asaleh.dev`, do not commit draw.io exports or SVGs; re-author the approved sketch as an inline `<svg>` component per ADR-003.
- Every free-floating text box is a defect: attach the label to the edge it belongs to.

**Mermaid (sketch-only on asaleh.dev)**

- The default theme is the library-default defect. Set `theme: base` with `themeVariables` for paper, ink, line and font, and `fontFamily` to the document's label family.
- One `flowchart LR` per idea. A `subgraph` is a subsystem; more than three is a hierarchy that needs its own diagram.
- Mermaid renders at the container's width: check the printed width and the resulting label size, not the browser's.
- On `asaleh.dev`, this is an authoring reference only; re-author the committed diagram as inline SVG per ADR-003.

**PlantUML (sketch-only on asaleh.dev)**

- `skinparam` for `defaultFontName`, `defaultFontSize`, `linetype ortho`, `shadowing false`, `backgroundColor` and `arrowColor`.
- `skinparam defaultFontSize 12` at full measure prints near 7 pt. Measure the render.

## Verification

1. Export to the medium's format: SVG into the document, PDF page, PNG on a slide.
2. Measure the smallest label in the output with `audit_pdf.py`, or by reading the SVG's `font-size` against its `width` attribute and the printed width.
3. Trace one path from the start box to the end box, reading only the labels.
4. Cover the caption. If the diagram does not say what it is about, the caption is doing the diagram's work.

## When a diagram is the wrong form

| Content | Wrong form | Right form |
|---|---|---|
| Five items with no relations | boxes in a row | a list |
| Values per option | boxes with numbers in them | a table |
| Dates and durations | a flow | a Gantt chart |
| A decision with two outcomes | a flowchart | two sentences |
| Everything the system does | one large diagram | a level-0 diagram plus one per subsystem |
| A class per file in the repo | a class diagram | the domain classes only, the rest in an appendix |
