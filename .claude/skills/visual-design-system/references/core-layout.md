# Core: canvas, grid, measure, rhythm

Every medium has a canvas, a live area, a column count and a baseline. Decide all four, write them at the top of the build file, and derive the rest by arithmetic. Numbers inherited from an earlier file that do not add up are wrong: fix the grid, not the text.

## The arithmetic

    live width = canvas width - inner margin - outer margin
    column     = (live width - (n - 1) * gutter) / n
    measure    = k * column + (k - 1) * gutter        (k body columns)
    lines      = live height / leading

Choose the live area and the column count first, then derive the column width. Choosing a column width and a gutter and hoping they fit is how documents end up with a 2 mm overhang.

## A4 document (reports, papers, specs, theses)

Canvas 210 x 297 mm. Margins 22 mm head, 22 mm foot, 22 mm inner (spine), 20 mm outer. Live area 168 x 253 mm.

12 columns with a 4 mm gutter: column = (168 - 44) / 12 = 10.33 mm.
Body in 8 columns: 8 x 10.33 + 7 x 4 = 110.7 mm.
Working margin in the last 4 columns: 53.3 mm, with the 4 mm gutter between body and margin (110.7 + 4 + 53.3 = 168).

Baseline 15.5 pt = 5.468 mm. 253 / 5.468 = 46.3, so the text block is 46 lines. Every vertical gap is a whole number of baseline steps: 1 step under a heading, 2 steps above a figure, 1 step between a figure and its caption.

Measure check at 10.5 pt: 110.7 mm = 313.8 pt; an average character is 0.48 em = 5.04 pt; 313.8 / 5.04 = 62 characters. Inside the 55-70 band.

## US Letter

215.9 x 279.4 mm. With the same 22 / 22 / 20 / 22 margins the live area is 173.9 x 235.4 mm.
12 columns, 4 mm gutter: column = (173.9 - 44) / 12 = 10.83 mm.
Body in 8 columns: 8 x 10.83 + 7 x 4 = 114.6 mm, about 65 characters at 10.5 pt.
46 lines gives a 14.5 pt baseline (5.117 mm).

## Two-column paper (IEEE-style conference or journal)

Take the live area from the template itself and measure it, do not recall it. Then:

    column = (live width - column gap) / 2

Check the result: 45-60 characters per column at 9.5-10 pt, and 3-5 mm between columns. If a course or a venue supplies a template, the template's numbers win and this file's A4 numbers do not apply.

## Slide (16:9, 13.333 x 7.5 in)

Canvas 338.7 x 190.5 mm. Safe margins 19 mm all round; live area 300.7 x 152.5 mm.
12 columns, 6 mm gutter: column = (300.7 - 66) / 12 = 19.56 mm.
Title band the top 3 baseline steps; body the rest; footer the bottom 10 mm.

Nothing that must be read sits within 19 mm of any edge, because a projector crops and a room's first row looks up.

## Screen

1440 px viewport: container 1200 px maximum, 12 columns, 24 px gutter, column = (1200 - 264) / 12 = 78 px.
768 px: 8 columns, 20 px gutter, container 720 px.
320 px: one column, 16 px margins.
The measure rule still holds: 60-75 characters, which at 16 px is 560-720 px.

## Artboard (graphics)

1080 px wide: 64 px margins, live 952 px, 12 columns with a 16 px gutter, column = (952 - 176) / 12 = 64.7 px.
Every other size in `graphics.md` derives from this one by scaling the margins proportionally, never by scaling the artwork.

## The margin column

The last 4 columns carry furniture and nothing else:

- the figure number, 8 pt mono, on the caption's first baseline;
- the equation number, 8 pt mono, on the equation's baseline;
- the source line under a figure, 7.5 pt;
- a short annotation that would otherwise sit in the prose.

Never run body text into the margin column. Never centre a figure in the full live width when the body is 8 columns: align the figure to the body's left edge so its left side agrees with the text above it.

## Vertical rhythm

| Gap | Steps |
|---|---|
| Heading to first line | 1 |
| Paragraph to paragraph | 0 (first-line indent) or 1, never both |
| Above a figure or table | 2 |
| Figure to caption | 0.5, snapped to the next baseline |
| Caption to following text | 1 |
| Section opener to first paragraph | 2 |
| Table cell padding | 2 pt vertical, 4 pt horizontal |
| Above a display equation | 1 |
| Below a display equation | 1 |

## Page breaks

- Each section starts a new page. A section that starts mid-page needs a reason you can state.
- A figure floats to the top of the next page rather than leaving 40% of the current page white.
- No page ends with a heading as its last line; no page ends with the first line of a paragraph.
- `orphans: 3; widows: 3` on body copy, on table rows and on captions.
- A table keeps its header with at least two rows (`break-inside: avoid` on the first rows, repeated `<thead>`).
- A figure and its caption never split across a page.
- The last page of a section may end early. Any other page that ends more than 40% white is a break bug.

## Two widths only

Every figure in a document is one of two widths: the full measure (110.7 mm on A4) or the margin column (53.3 mm). A figure at 87 mm is a figure nobody decided about. The same rule applies to a slide (full live width, or half the live width) and to a screen (container width, or a half-width column).
