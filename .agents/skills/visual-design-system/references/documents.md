# Documents: reports, papers, specs, theses

A document is for work someone will study, mark, cite or return to. If the reader has two minutes, `choosing-the-artifact.md` says so before you start laying out pages.

Geometry, measure and baseline come from `core-layout.md`. This file sets what goes on the pages.

## Structure, in order

1. **Cover** (one page): the title, one number or one line that states the finding, who wrote it, when, and for whom.
2. **Standfirst or abstract** (same page or page 2): 80-150 words, no box, no tint, no "In this report we will".
3. **Contents** (from 8 pages): section titles, page numbers resolved by the build (`target-counter`), no dot leaders wider than the text they connect.
4. **Sections**, each on a new page, each with a hanging numeral, a title and a standfirst.
5. **Figures and tables** inside the sections, numbered per section or per document, never both.
6. **Appendix**: the material a reader checks rather than reads.
7. **References**: one style, applied by the build, not by hand.

Length: 300-400 words of argument per page at this measure. A section opener earns a new page when the section runs two pages or more; a one-page section starts on the page it lands on.

## Cover

| Element | Size | Rule |
|---|---|---|
| Title | 44 / 46 display | two lines maximum; no subtitle dressed as a title |
| Subtitle | 15 / 20 | one line, in the structure accent |
| The finding | 64 pt mono, or 12 / 18 | one number with one line of context, or one sentence |
| Rule | 0.5 pt, 110.7 mm | under the title block, nothing else on the page |
| Author block | 8.5 / 12 | two columns, no table rules, no ID grid |
| Footer line | 8 pt mono | repository, URL, date |

No KPI cards. No four-up statistics. No logo wall. One graphic at most, full measure, and only if it carries evidence: a 55 mm sparkline of the series the finding comes from, with its peak labelled.

## Section opener

Hanging numeral in the margin column at 28 pt in the structure accent, baseline-aligned with the title. Title at 20 pt in ink. A 0.5 pt rule 110.7 mm wide. A standfirst at 12.5 / 18. Then body.

No boxed heading, no full-width rule, no coloured band. The numeral does the work.

## Running heads and folios

Outer margin only: the current section title, 7.5 pt label, uppercase, +0.06em; the folio at the outer edge of the same line. No centred page number, no document title on the left and the course on the right, no "n of N" unless the reader needs the total.

On a first page of a section, no running head. On the cover, none.

## Captions

    Figure 7   November converts best; May carries the most traffic but the weakest intent.
               Source: artifacts/eda_summary.json

- The number in the margin column, 8 pt mono, on the caption's first baseline.
- A sentence that says what to look at, not what the figure is. "Monthly conversion, 2024" is a label; "November converts best" is a caption.
- A source line at 7.5 pt, always: the file, the query or the table the numbers came from.
- Sentence case, full stop, no "Figure 7 shows that".
- Table captions go above the table; figure captions go below the figure.

## Tables

- A 0.75 pt ink rule under the header, hairlines between rows, nothing else. No vertical rules, no zebra stripes, no filled header.
- Units in the header ("Revenue, EGP"), never in every cell.
- Figures in the mono face, right-aligned or decimal-aligned; text left-aligned; the first column left-aligned.
- Bold the one cell that matters, or mark it once with the signal accent. Not both.
- Empty is an en dash with a footnote, or the word "none". Never a blank cell with no explanation.
- Six columns is the ceiling at 8.5 pt in the 110.7 mm measure. Above that: split the table, or turn it into a list with a metric block, or into a diagram.
- A table that continues over a page repeats its header and keeps two rows with it.
- Totals in a rule above the total row, not a double rule below the last row.

## Callouts

At most one per section: the structure accent at 8% (`#E9F0EC`), no border, no rounded corners, no icon, the text at body size, 12.5 pt of padding. A callout is for the sentence that changes how the reader uses the document, not for a definition and not for a summary of the paragraph above it.

## Footnotes and side notes

7.5 / 10, in the margin column when it is shorter than 12 words and at the foot when it is a sentence. Never both places in one document.

## Cross-references

"Section 4.2", "Table 3", "Equation (2)", "Figure 7", never "the table above" or "as discussed earlier". A cross-reference is resolved by the build so a moved section does not leave a lie behind.

## Maths

Any expression with more than one operator or with a subscript is a numbered display equation. Variables italic, operators upright, the number in the margin column at 8 pt mono, one baseline step above and below. Full rules in `mathematics.md`.

## Before delivery

- Every page looked at as an image, at its real width.
- `audit_pdf.py` clean, `pdffonts` free of fallbacks.
- Contents and figure lists resolve to the right pages.
- No page ends more than 40% white except the last of a section.
- No heading stranded at the foot of a page.
