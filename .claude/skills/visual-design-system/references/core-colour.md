# Core: colour

Colour marks structure or meaning. A colour with no named job is decoration and is deleted. Every value below is checked against the paper it sits on; the ratios are measured, not estimated.

## The register (the default for a document)

| Token | Hex | Job | Contrast on paper |
|---|---|---|---|
| paper | `#FBFAF7` | the page | - |
| ink | `#16181D` | body text, primary data series, rules at full strength | 17.01:1 |
| muted ink | `#5C6169` | captions, secondary text, axis labels | 5.97:1 |
| hairline | `#D8D3C8` | table rules, dividers, 0.5-0.75 pt | 1.43:1 (rules only, never text) |
| structure | `#0F5B4E` | section numerals, rules, links, the structural accent | 7.66:1 |
| signal | `#B5482B` | the one thing per spread to read first: a warning, a drop, the exception | 5.12:1 |
| brass | `#C9A227` | at most twice in a document: a mark, a dot, a tint. Never text | 2.32:1 |
| data grey | `#B9B4A9` | de-emphasised series and context marks | 1.98:1 (marks only, never text) |
| pass | `#2F6B4F` | a good result, a passing check | 6.03:1 |
| warn | `#B5482B` | the same value as signal, when it means a warning | 5.12:1 |

Two rules that follow from the numbers: **brass and data grey never carry text** (2.32:1 and 1.98:1 fail 4.5:1), and **muted ink fails on a dark background** (2.85:1 on ink), so a dark panel needs its own light muted value.

## Choosing a different register

The skeleton is fixed; the register is chosen per artifact. Four steps:

1. **Paper.** Warm (`#FBFAF7`, `#FAF6EF`) for a report read on screen or printed at home; pure white for a document that will be printed commercially or shown on a projector; a light cool grey (`#F7F8FA`) for a technical or product document.
2. **Ink.** Near-black, never `#000000`: `#16181D`, `#111418`, `#14171C`.
3. **Structure accent.** Dark enough for 4.5:1 on the paper: navy `#1F3A5F` (11.48:1 on white), teal `#0E5C63` (7.69:1), slate `#2B3A55` (11.42:1).
4. **Signal accent.** One, in a different temperature from the structure accent: oxblood `#7B2D26` (9.35:1), clay `#8A4B2A` (6.73:1), brick `#B5482B` (5.12:1).

Record the four values at the top of the build file. A second document that reuses the first one's family and accent because it worked is a defect, not consistency.

## What each colour is allowed to mark

- **Structure:** section numerals, hairlines at full strength, links, the rule under a title. Never a heading's text colour on a page where the body is ink.
- **Signal:** one element per spread, slide or screen. If two things are signal, neither is.
- **Semantic pair:** pass and warn, in tables and status lines only. Never red and green alone: add a word or a mark, so the meaning survives greyscale and colour-blind reading.
- **Data:** the primary series in ink or the structure accent, the context series in data grey. One accent per chart, plus grey.
- **Tint:** an accent at 8% for a callout fill (`#E9F0EC` for structure), no border, no rounded corners. Never tint text.

## Checks

Contrast, WCAG 2.1 AA: 4.5:1 for body text, 3:1 for text 24 px and over or 18.66 px bold, 3:1 for a UI boundary or an icon that carries meaning.

    def ratio(a, b):
        def lin(c):
            c /= 255
            return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
        def L(h):
            r, g, b = (int(h[i:i + 2], 16) for i in (1, 3, 5))
            return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
        hi, lo = sorted((L(a), L(b)), reverse=True)
        return (hi + 0.05) / (lo + 0.05)

- **Greyscale test.** Desaturate the page. If two things that differ in meaning now look the same, the colour was doing work that position or a label should do.
- **Sample the render.** Take the pixel colour from the rendered page, not from the stylesheet: an alpha tint over a warm paper does not print as the hex you typed.
- **Count the colours.** More than six in one artifact, outside a chart's ramp, means some of them have no job.

## Retire outright

`#4338CA` (the default purple), `#EEF2FF` (its tint), `#64748B` and `#CBD5E1` (framework greys), the green/yellow/red pill badges, and the plotting library defaults `#1F77B4`, `#D62728`, `#2CA02C`. Together they are the signature of a file nobody chose the colours for.

Rainbow ramps, gradients as backgrounds, and a colour that appears exactly once are the same defect in different clothes: they were available, so they were used.
