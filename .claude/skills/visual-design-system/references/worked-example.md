# Worked example: one report, end to end

A data report on a churn model, fourteen pages plus a six-page paper, built with WeasyPrint from a Python script. It is here because every number below was chosen rather than inherited, and the reasoning maps onto any document.

## What it looked like before

Competent WeasyPrint defaults: DejaVu Serif body, DejaVu Sans headings, one purple accent (`#4338CA`), a lavender callout with a 3 pt left border on most pages, four bordered KPI cards on the cover, matplotlib charts drawn at 14 x 5 in and scaled to 45% of their natural width.

Nothing was broken. Nothing looked designed. The diagnosis was not "the colours are wrong" but "nobody decided anything": every value was the renderer's or the library's.

## The decisions, and the rule each one serves

| Decision | Value | Rule it serves |
|---|---|---|
| Page and margins | A4, 22 / 22 / 20 / 22 mm, live 168 x 253 mm | geometry first (`core-layout.md`) |
| Grid | 12 columns, 4 mm gutter, column 10.33 mm | nothing off the grid |
| Body measure | 8 columns = 110.7 mm, about 62 characters at 10.5 pt | 55-70 characters |
| Baseline | 15.5 pt, 46 lines to the block | every gap is a whole step |
| Display family | Newsreader 500/600 | a chosen face, not a default |
| Reading family | Source Serif 4, 10.5/15.5, ragged right | measure rule, no justification under 70 |
| Label family | Archivo 8/11, uppercase at +0.06em | one job per family |
| Numbers | IBM Plex Mono 500, tabular | digits align down the column |
| Paper / ink | `#FBFAF7` / `#16181D` | 17.01:1, warm paper |
| Structure accent | `#0F5B4E` deep pine (7.66:1) | numerals, rules, links |
| Signal accent | `#B5482B` brick (5.12:1) | one thing per spread |
| Brass | `#C9A227`, twice at most, never as text (2.32:1) | a mark, not a label |
| Figures | drawn at 110.7 mm or 53.3 mm, 100% | final size, never scaled |
| Figure type | 7 pt floor, 0.75 pt strokes | measured from the PDF text layer |
| Charts | one accent plus grey, labels at the series end, no in-plot legend | one accent per chart |
| Cover | one number at 64 pt mono, one line of context, no KPI cards | one loud element |
| Section openers | hanging numeral at 28 pt in pine, 0.5 pt rule at 110.7 mm | hierarchy from position |
| Maths | three expressions promoted to numbered display equations | numbered display equations |
| Captions | sentence title plus a source line, number in the margin at 8 pt mono | caption says what to look at |
| Tables | 0.75 pt header rule, hairlines, mono figures, no vertical rules | table rules |

## Four before-and-after moves

**The cover.** Four bordered KPI cards with purple numbers became one number: 0.7521 in mono at 64 pt, with "held-out PR-AUC, against 0.6534 for the logistic baseline" at 12 pt beneath it. The cards were four things to read; the finding is one.

**A table that should have been a chart.** An ablation study sat in a table row: 0.7521 down to 0.3739 as features were removed. It became a slope chart: two dots, one line, the delta labelled once. The most important number in the report was in a table cell because a table was easy.

**A figure that printed at 4 pt.** Charts drawn at 14 x 5 in and scaled to 45% print their labels at 4-5 pt, which no measurement pass had caught because nobody measured. Drawing at 110.7 mm with `font.size 7.5` and `savefig.bbox=None` fixed it; the check afterwards was `audit_pdf.py`, which lists every span below the floor with its page.

**A callout on most pages.** The lavender box with the left border appeared wherever there was a paragraph worth keeping. It became one tinted callout per section at 8% of the structure accent, no border, and half of them were deleted because the sentence was ordinary prose.

## What the final verification showed

- Smallest printed type: one span at 7.1 pt, the route list on the architecture page. Nothing under 7 pt.
- Fonts: Archivo, Newsreader, IBM Plex Mono, Source Serif 4, all embedded and subset. No DejaVu left in the report.
- Two glyphs that had needed a font fallback (`∈`, `→`) were reworded rather than left to fall back.
- Every chart vector, every raster figure at 300 dpi or better at final size.
- Fourteen pages, no page ending more than 40% white except the last of a section.

## What generalises, and what does not

Generalises: the order of decisions, the arithmetic of the grid, the three-role scale, the two figure widths, the measurement pass, and the fact that the last defect found was a single glyph at 7.1 pt.

Does not generalise: the palette, the families and the cover's single number. They belong to that document's content and to its register. A second report reusing them because they worked is the template this skill exists to replace.
