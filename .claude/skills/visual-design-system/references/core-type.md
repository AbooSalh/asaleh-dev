# Core: type

Three roles, three families at most, one scale per medium. A family with no role is deleted; a role with two families is a mistake.

## Roles

| Role | Carries | Weights | Never |
|---|---|---|---|
| **Display** | cover title, section titles, subsection heads, pull numbers | 500-600 | body copy, captions, table cells |
| **Reading** | body, standfirst, long captions | 400, italic for emphasis | labels, numerals in tables |
| **Label** | running heads, captions, table headers, folios, tags, buttons | 500-600, uppercase at +0.06em for short labels | sentences longer than one line in uppercase |
| **Number** (mono) | table figures, KPI values, axis ticks, annotations, figure and equation numbers | 500, tabular | prose |

Three families cover the four roles when the label role borrows the display family's uppercase. Four families is the ceiling and needs a reason per family.

## Families (all open licence; ship the files, do not link a CDN)

| Job | Family | Licence | Fallback stack |
|---|---|---|---|
| Display serif | Newsreader, Fraunces, Instrument Serif | OFL | `Newsreader, Georgia, serif` |
| Display sans | Archivo, Space Grotesk, Sora | OFL | `Archivo, Helvetica, sans-serif` |
| Reading serif | Source Serif 4, Newsreader, Literata, Crimson Pro | OFL | `"Source Serif 4", Georgia, serif` |
| Reading sans | Inter, IBM Plex Sans, Public Sans | OFL | `Inter, system-ui, sans-serif` |
| Numbers | IBM Plex Mono, JetBrains Mono, Roboto Mono | OFL | `"IBM Plex Mono", monospace` |
| Arabic | IBM Plex Sans Arabic, Noto Naskh Arabic, Amiri, Cairo | OFL | `"IBM Plex Sans Arabic", "Noto Naskh Arabic", sans-serif` |

Ship `.woff2` next to the build script and load them by relative path so CI and a laptop render the same file. A CDN font is a font you cannot verify later.

## Print scale (body 10.5 pt)

| Role | Size / leading | Family | Use |
|---|---|---|---|
| Cover title | 44 / 46 | display, 600 | two lines maximum |
| Cover subtitle | 15 / 20 | display, 400 | one line |
| Section title | 20 / 23 | display, 500-600 | one per section |
| Subsection | 12.5 / 16 | display, 500 | two levels of heading, then a run-in |
| Standfirst | 12.5 / 18 | reading, 400 | the paragraph under a section title |
| Run-in heading | 10.5 / 14 | label, 600 | bold, sentence case, ends with a full stop |
| Body | 10.5 / 15.5 | reading, 400 | 55-70 characters |
| Table | 8.5 / 11.5 | label + number | header in the label family, figures in mono |
| Caption | 8 / 11 | label, 400 | sentence case |
| Footnote | 7.5 / 10 | label, 400 | the floor for print |
| Running head, folio | 7.5 / 9 | label, 500, uppercase +0.06em | outer margin |
| Figure and equation number | 8 / 9 | mono | margin column |
| Pull number | 64 / 66 | mono, 500 | one per cover or per spread |

Steps below the body run at a ratio of 1.15-1.2; steps above it at 1.25-1.35. The cover title is a separate decision, not a scale step. If you need a fourth heading level, the document has a structure problem, not a type problem.

## Screen scale (base 16 px)

| Role | Size / leading | Use |
|---|---|---|
| Body | 16 / 26 | never below 16 |
| Secondary | 14 / 20 | metadata, helper text; floor 13 |
| Caption | 12 / 16 | timestamps, legal; floor 12 |
| Subsection | 20 / 28 | card and section titles |
| Section | 24 / 32 | page sections |
| Page title | 32 / 40 | one per screen |
| Display | 48 / 56 | the one number |

Line height 1.5-1.6 for body, 1.25-1.3 for titles. Measure 60-75 characters.

## Slide scale (base 24 pt on a 16:9 canvas)

| Role | Size / leading | Use |
|---|---|---|
| Body | 24 / 32 | the floor for anything read aloud |
| Secondary, source | 18 / 24 | the slide floor, never smaller |
| Subsection | 32 / 40 | two per slide maximum |
| Title | 44 / 50 | one claim, one line if it fits |
| Display number | 64-96 | one per slide |

## Features

- **Tabular figures** in tables, axes, KPIs and annotations. Without them, columns do not align and the data looks assembled rather than set.
- **Real weights only.** Check that the family ships the weight you ask for; a browser or a renderer will fake a bold by smearing, which is visible at 44 pt.
- **No synthetic italic.** Arabic has no italic; emphasis there is weight, colour or a rule.
- **Tracking** +0.06em on short uppercase labels; 0 or slightly negative (-0.01em) on display. Never tracking on lowercase body, never on Arabic.
- **Quotes and dashes:** typographic quotes in prose, straight quotes only inside code. En dash for ranges (2019-2024), em dash for an interruption, and sparingly: the `humanizer` skill already limits them in prose.
- **Non-breaking spaces** between a number and its unit, in "Figure 4", and inside a numeral with a thousands separator.
- **No underline** except links. No letterspaced or all-caps sentences.

## Alignment and breaks

- Ragged right (`text-align: left`), `hyphens: manual`. Justification earns its keep past 70 characters and not before.
- Arabic and Hebrew: ragged **left** (`text-align: right`) and mirrored margins.
- `orphans: 3; widows: 3`. No heading as the last line of a page. No single-word last line where a rewrite avoids it.
- A number that starts a sentence is spelled out; a number in a table is never spelled out.

## Arabic and right-to-left

- **Mirror the geometry, not the type.** Inner margin on the right, folio on the left, hanging section numerals on the right, figure numbers in the right-hand margin.
- **No letter-spacing anywhere in Arabic.** Tracking breaks the joins between letters and the word stops being a word. Uppercase does not exist.
- Body 11-12 pt at 1.6-1.7 leading; Naskh needs more leading than a Latin serif at the same size.
- **Digits:** choose once per document, Western (0-9) or Arabic-Indic (٠-٩), and record it. Data tables keep Western digits in the mono face even in an Arabic document, because that is what a reader copies into a spreadsheet.
- **Bidirectional text:** wrap Latin words, code and numbers inside Arabic sentences in `<span dir="ltr">` (or U+2066 ... U+2069) so the punctuation does not jump to the wrong end.
- Parentheses and brackets mirror; a Latin term inside Arabic keeps its own direction and its own punctuation.
- Test by rendering: look for a letter that lost its join, a number that moved to the wrong end, a bracket that faces the wrong way, and a Latin word whose full stop landed at the start.

## Floors, per medium

| Medium | Floor | Applies to |
|---|---|---|
| Print document | 7 pt | footnotes, source lines, figure numbers |
| Inside a figure | 7 pt | ticks, labels, annotations, legend |
| Slide | 18 pt | everything, including the source line |
| Web | 16 px body, 12 px absolute floor | captions and legal text |
| 1280x720 graphic | 60 px | any text that must survive a thumbnail |
