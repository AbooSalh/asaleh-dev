---
title: "ADR-002: Warm Paper Technical Spec color register, derived dark mode and typography scale"
status: Accepted
date: 2026-12-24
deciders:
  - Ahmed Saleh
related_issues:
  - 8
  - 12
  - 13
  - 14
  - 19
  - 20
  - 33
related_adrs:
  - ADR-001
  - ADR-003
---

# ADR-002: Warm Paper Technical Spec color register, derived dark mode and typography scale

## Context and constraints

`asaleh.dev` is read before it is clicked. Recruiters, engineers, and freelance clients scan long SDDs, reading lists, and service terms on laptop and phone screens, often in poor light. The visual system has to keep that text calm and legible while leaving the content in charge.

The constraints that shape this record:

- Light is the primary register. The site is designed as Warm Paper first, and dark mode is a derived theme rather than a second palette with its own identity.
- Every token value lives in one token file. Components, Tailwind utilities, and MDX wrappers read CSS custom properties; raw hex values, pixel spacing, radii, and motion durations do not appear inside components.
- Text contrast must meet WCAG 2.1 AA (`>= 4.5:1` for body text, `>= 3:1` for UI boundaries and focus rings) in both registers.
- Theme choice is resolved before first paint. The page defaults to light, keeps a stored choice, and follows `prefers-color-scheme` when no choice is stored. There is no flash of the wrong theme.
- Typography is self-hosted in `.woff2` files. There are no runtime font CDN requests.
- Implementation lands in the issue #12 token engine, issue #13 font stack, and issue #14 layout. This ADR locks the values those issues consume.
- Diagram rules stay in ADR-003. This ADR only supplies the colors and type those diagrams use.

## Decision

I am locking the Warm Paper Technical Spec as follows:

1. The light register in the table below is canonical. Its values do not change in components.
2. Dark mode uses the derived register below through explicit `[data-theme="dark"]` overrides. It is never produced by inverting or filtering the light colors.
3. Typography uses three self-hosted families with one job each: `Newsreader` for display, `Inter` for reading and UI labels, and `IBM Plex Mono` for numbers and code.
4. Spacing follows an eight-step scale from `4px` to `64px`. Interactive targets are at least `44x44px`, and focus rings are `2px` with `2px` offset.
5. Retired anti-patterns in the final section are rejected in review. This includes decorative AI-template icons such as brains, sparkles, and rockets.

## Light register (primary)

| Token | Hex | Role | Permitted use |
| :--- | :--- | :--- | :--- |
| `--paper` | `#FBFAF7` | Page canvas | Default page background |
| `--surface` | `#F3F1EC` | Subtle raised surface | Callout and code surfaces; related tint overlays stay at or below 8% opacity |
| `--ink` | `#16181D` | Primary text and primary diagram strokes | Body text, headings, table content, primary data series |
| `--ink-muted` | `#5C6169` | Secondary text and context | Captions, metadata, axis labels, secondary diagram strokes, accessible control borders |
| `--line` | `#D8D3C8` | Hairlines and dividers | 1px rules, table separators, dividers; never text, never the only boundary of an interactive control |
| `--accent-structure` | `#0F5B4E` | Structure accent | Links, section numerals, active rules, focus rings, critical paths in diagrams |
| `--accent-signal` | `#B5482B` | Signal accent | At most one callout or warning per viewport; pair it with a word or symbol |
| `--pass` | `#2F6B4F` | Passing state | Passing checks and metrics; pair with a label or symbol |
| `--warn` | `#B5482B` | Warning state | Alias of `--accent-signal`; shares its one-signal limit and needs a label or symbol |
| `--brass` | `#C9A227` | Non-text mark | At most twice per page; never text |
| `--data-grey` | `#B9B4A9` | De-emphasised data mark | Context marks only; never text |

Light text and UI contrast, measured against `--paper` and `--surface`:

| Pair | Contrast on `--paper` | Contrast on `--surface` | Requirement | Result |
| :--- | :--- | :--- | :--- | :--- |
| `--ink` | 17.01:1 | 15.73:1 | >= 4.5:1 | Pass |
| `--ink-muted` | 5.97:1 | 5.52:1 | >= 4.5:1 | Pass |
| `--accent-structure` | 7.66:1 | 7.08:1 | >= 4.5:1 | Pass |
| `--accent-signal` | 5.12:1 | 4.74:1 | >= 4.5:1 | Pass |
| `--pass` | 6.03:1 | 5.58:1 | >= 4.5:1 | Pass |
| `--warn` | 5.12:1 | 4.74:1 | >= 4.5:1 | Pass |
| `--line` | 1.43:1 | 1.32:1 | Non-text hairline only | Not text |
| `--brass` | 2.32:1 | 2.14:1 | Non-text mark only | Not text |
| `--data-grey` | 1.98:1 | 1.83:1 | Non-text mark only | Not text |

`--paper` and `--surface` differ by 1.08:1 in light mode. That tonal step is intentional, so a card or callout does not rely on a border. Do not use `--line`, `--brass`, or `--data-grey` to carry text or meaning on their own.

## Derived dark register

The dark register maps the same semantic roles to explicit values. It keeps the paper and ink relationship while replacing the light muted ink, line, and accents with values that pass on dark surfaces.

| Token | Hex | Role | Permitted use | Dark note |
| :--- | :--- | :--- | :--- | :--- |
| `--paper` | `#16181D` | Page canvas | Default dark page background | Inverted paper/ink pair |
| `--surface` | `#1F2229` | Subtle raised surface | Callout fills, code surfaces, input backgrounds | Lifted 1.12:1 above dark paper |
| `--ink` | `#FBFAF7` | Primary text and primary diagram strokes | Body text, headings, table content | Inverted ink/paper pair |
| `--ink-muted` | `#B3B6B0` | Secondary text and context | Captions, metadata, axis labels, accessible control borders | Own light muted value; never reuse `#5C6169` on dark |
| `--line` | `#3A3E47` | Hairlines and dividers | 1px rules, table separators, dividers | Never text or the only interactive boundary |
| `--accent-structure` | `#63BFA8` | Structure accent | Links, section numerals, active rules, focus rings, critical paths | Lighter teal for dark surfaces |
| `--accent-signal` | `#E28A68` | Signal accent | At most one callout or warning per viewport; pair it with a word or symbol | Warm signal for dark surfaces |
| `--pass` | `#75C99B` | Passing state | Passing checks and metrics; pair with a label or symbol | Lighter semantic green |
| `--warn` | `#E28A68` | Warning state | Alias of dark `--accent-signal`; same one-signal limit | Follows dark signal |
| `--brass` | `#D6B54A` | Non-text mark | At most twice per page; never text | Mark only |
| `--data-grey` | `#6F737C` | De-emphasised data mark | Context marks only; never text | Mark only |

Dark text and UI contrast, measured against `--paper` and `--surface`:

| Pair | Contrast on `--paper` | Contrast on `--surface` | Requirement | Result |
| :--- | :--- | :--- | :--- | :--- |
| `--ink` | 17.01:1 | 15.25:1 | >= 4.5:1 | Pass |
| `--ink-muted` | 8.66:1 | 7.76:1 | >= 4.5:1 | Pass |
| `--accent-structure` | 8.07:1 | 7.24:1 | >= 4.5:1 | Pass |
| `--accent-signal` | 6.82:1 | 6.12:1 | >= 4.5:1 | Pass |
| `--pass` | 8.95:1 | 8.02:1 | >= 4.5:1 | Pass |
| `--warn` | 6.82:1 | 6.12:1 | >= 4.5:1 | Pass |
| `--line` | 1.66:1 | 1.49:1 | Non-text hairline only | Not text |
| `--brass` | 8.94:1 | 8.01:1 | Non-text mark only | Not text |
| `--data-grey` | 3.74:1 | 3.35:1 | Non-text mark only | Not text |

Interactive control boundaries and focus rings do not use `--line` alone. Use `--ink-muted` or `--accent-structure`; both exceed the `3:1` UI requirement in both registers. `--accent-structure` is the focus ring color: 7.66:1 on light `--paper`, 7.08:1 on light `--surface`, 8.07:1 on dark `--paper`, and 7.24:1 on dark `--surface`.

## Typography spec

Three self-hosted families cover the roles. `Newsreader` is the locked display family. `Inter` carries reading text and UI labels. `IBM Plex Mono` carries numbers, metrics, table figures, and code. All three ship as repository-owned `.woff2` files loaded with `@font-face`; no Google Fonts or other CDN link is allowed.

| Role | Token | Family | Fallback stack | Weights | Features and rules |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Display | `--font-display` | `Newsreader` | `"Newsreader", Georgia, serif` | 500, 600 | Page titles, section titles, pull numbers; never body copy or table cells; tracking `-0.01em` at display sizes |
| Reading and labels | `--font-reading` | `Inter` | `Inter, system-ui, sans-serif` | 400, 500, 600 | Body text, standfirsts, captions, table headers, buttons; italic only for emphasis from a real italic file |
| Numbers and code | `--font-mono` | `IBM Plex Mono` | `"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace` | 500 | Table figures, KPI values, axis ticks, figure labels, code; tabular figures in tables, KPIs, and diagrams |

Screen scale:

| Role | Token | Size / line-height | Family and weight | Use |
| :--- | :--- | :--- | :--- | :--- |
| Body | `--text-body` | 16px / 1.6 (25.6px) | Inter 400 | Default reading text; `16px` is the floor and never drops smaller |
| Secondary | `--text-secondary` | 14px / 20px (1.43) | Inter 400 or 500 | Metadata, helper text, footnotes |
| Caption | `--text-caption` | 12px / 16px (1.33) | Inter 400 or 500 | Timestamps, legal text, labels; `12px` is the absolute floor |
| Subsection | `--text-subsection` | 20px / 26px (1.3) | Newsreader 500 | Card and subsection titles |
| Section | `--text-section` | 24px / 30px (1.25) | Newsreader 500 | Page sections |
| Page title | `--text-title` | 32px / 40px (1.25) | Newsreader 600 | One per screen |
| Proof number | `--text-proof-number` | 48px / 60px (1.25) | IBM Plex Mono 500 | One proof number per screen when used |

The proof number is not the display heading role. Headings use `Newsreader` through `--font-display`; proof numbers use `IBM Plex Mono` through `--text-proof-number`.

Type rules:

- Body line height stays at 1.5 to 1.6; headings and the proof number stay at 1.25 to 1.3; secondary and caption text stay at 1.3 to 1.5.
- Reading measure is 60 to 75 characters, with prose capped at `65ch`. Text is left aligned and ragged right (`hyphens: manual`), with `orphans: 3` and `widows: 3`.
- Sizes use `rem` so browser zoom scales everything; hairlines stay `1px`. Never set type below `16px` for body, `14px` for secondary, or `12px` for captions.
- Set `font-variant-numeric: tabular-nums` on tables, KPIs, metrics, and diagram labels. Numbers in tables never get spelled out.
- Use real font files for every requested weight and style. Do not rely on synthetic bold or synthetic italic.
- Tracking is `+0.06em` only on short uppercase labels. It is never applied to body copy or Arabic text.
- Use one display size per screen. Two competing titles means the screen has two jobs; fix the hierarchy before adding type.
- Links use `--accent-structure` and underline. Underline is reserved for links.

## Spacing, layout and state contract

Spacing tokens:

| Token | Value | Typical use |
| :--- | :--- | :--- |
| `--space-1` | 4px | Icon gaps, tight inline rhythm |
| `--space-2` | 8px | Label to control, compact pairs |
| `--space-3` | 12px | Dense table padding, list gaps |
| `--space-4` | 16px | Default component padding |
| `--space-5` | 24px | Card padding, grid gutter |
| `--space-6` | 32px | Subsection spacing |
| `--space-7` | 48px | Section spacing |
| `--space-8` | 64px | Major page breaks |

Shape and motion tokens: `--radius-1: 4px`, `--radius-2: 8px`, and `--duration: 150ms`. Pill radii are not part of the system. `prefers-reduced-motion: reduce` removes transitions and animations instead of shortening them to another nonzero value.

Layout contract:

- Maximum container width is `1200px`. Use a 12-column grid with a `24px` gutter on desktop, 8 columns at `768px`, and one column at `320px`.
- Verify every visible change at `320px`, `768px`, and `1440px` in both light and dark themes.
- At `320px` there is zero horizontal page scroll. Tables and code blocks either stack or scroll inside their own container; the page never scrolls sideways.
- Space comes from the scale above. A `13px` gap is not a design decision.
- All interactive targets are at least `44x44px` and spaced at least `8px` apart.
- Focus is always visible: a `2px` ring in `var(--accent-structure)` with `outline-offset: 2px`. Never remove an outline without an equal or better replacement.
- Colour never carries meaning alone. Pair `--pass` and `--warn` with a word or shape, and keep pass/warn readable in greyscale.

Every touched interactive view implements these states:

| State | Requirement |
| :--- | :--- |
| Empty | State what the area is for and the one action that fills it |
| Loading | A layout-matching skeleton or a spinner inside the loading area; never a full-page overlay for a partial load |
| Partial | Show what arrived, name what failed, and put retry on the failed part |
| Error | Say what happened, what it means, what to do next, and offer retry; never a bare "Something went wrong" |
| Success | Confirm the specific action that completed |
| Disabled | Visible as disabled with the reason available; disabled is not read-only |
| Permission | State what the user cannot do and who can; never a blank page |
| Offline | Show the last known state and when it was last known |
| Long content | Wrap text, offer a way to read truncated text, and survive long names |

## Token file and theme contract

- `src/styles/tokens.css` is the only file that declares raw color hex values. Tailwind CSS v4 `@theme` maps utilities and component classes to those CSS custom properties.
- `:root` declares the light register and `color-scheme: light`. `[data-theme="dark"]` declares the derived dark register and `color-scheme: dark`.
- A small inline script in `<head>` resolves the stored choice before first paint. With no stored choice, `prefers-color-scheme: dark` selects dark; otherwise light is the default.
- The theme toggle exposes a clear text or icon-plus-text label and `aria-pressed`. It keeps a `44x44px` target and a visible focus ring.
- Components use semantic tokens such as `var(--ink)` and `var(--surface)`, not hex literals, raw pixel spacing, raw millisecond durations, or palette indexes.

## Contrast verification method

Contrast ratios are computed with the WCAG 2.1 relative luminance formula, not estimated by eye. This complete, runnable script verifies every text/background pair and UI/focus pair in both registers and exits non-zero on any failure. Save it as `verify_adr002_contrast.py` and run `python3 verify_adr002_contrast.py` from the repository root:

```python
#!/usr/bin/env python3
"""Verify WCAG 2.1 AA contrast for the ADR-002 token registers."""
import sys

LIGHT = {
    "paper": "#FBFAF7",
    "surface": "#F3F1EC",
    "ink": "#16181D",
    "ink-muted": "#5C6169",
    "line": "#D8D3C8",
    "accent-structure": "#0F5B4E",
    "accent-signal": "#B5482B",
    "pass": "#2F6B4F",
    "warn": "#B5482B",
    "brass": "#C9A227",
    "data-grey": "#B9B4A9",
}
DARK = {
    "paper": "#16181D",
    "surface": "#1F2229",
    "ink": "#FBFAF7",
    "ink-muted": "#B3B6B0",
    "line": "#3A3E47",
    "accent-structure": "#63BFA8",
    "accent-signal": "#E28A68",
    "pass": "#75C99B",
    "warn": "#E28A68",
    "brass": "#D6B54A",
    "data-grey": "#6F737C",
}
TEXT_TOKENS = ["ink", "ink-muted", "accent-structure", "accent-signal", "pass", "warn"]
NON_TEXT_TOKENS = ["line", "brass", "data-grey"]
UI_TOKENS = ["ink-muted", "accent-structure"]


def ratio(a, b):
    def lin(c):
        c /= 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    def luminance(hex_color):
        r, g, b = (int(hex_color[i:i + 2], 16) for i in (1, 3, 5))
        return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)

    hi, lo = sorted((luminance(a), luminance(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def verify(name, register):
    failures = []
    for token in TEXT_TOKENS:
        for background in ("paper", "surface"):
            value = ratio(register[token], register[background])
            print(f"{name:5} {token:17} on {background:7} {value:5.2f}:1  text >= 4.5:1")
            if value < 4.5:
                failures.append(f"{name} {token} on {background}: {value:.2f}:1 < 4.5:1")
    for token in NON_TEXT_TOKENS:
        for background in ("paper", "surface"):
            value = ratio(register[token], register[background])
            print(f"{name:5} {token:17} on {background:7} {value:5.2f}:1  mark/hairline only")
    for token in UI_TOKENS:
        for background in ("paper", "surface"):
            value = ratio(register[token], register[background])
            print(f"{name:5} UI {token:12} on {background:7} {value:5.2f}:1  UI/focus >= 3:1")
            if value < 3:
                failures.append(f"{name} UI {token} on {background}: {value:.2f}:1 < 3:1")
    return failures


failures = verify("light", LIGHT) + verify("dark", DARK)
if failures:
    print("\nFAILURES:")
    for failure in failures:
        print(f"- {failure}")
    sys.exit(1)
print("\nPASS: all text pairs >= 4.5:1 and all UI/focus pairs >= 3:1 in both registers.")
```

A text pair below `4.5:1` fails the ADR; a UI boundary or focus ring below `3:1` fails the ADR. The tables above record the measured results from this script for both registers.

## Alternatives considered

| Option | Why it was rejected | What this ADR uses instead |
| :--- | :--- | :--- |
| Invert or filter the light palette with CSS | Filters shift hue and fail contrast checks; muted ink and accents do not survive inversion | Explicit derived dark values with their own measured ratios |
| Pure white `#FFFFFF` page background | Higher glare and a colder register than the Warm Paper brief | Warm paper `#FBFAF7` with a `#F3F1EC` surface |
| Framework default palette or generated theme | Generic slate and indigo defaults blur every project into the same look and fail the Warm Paper identity | Locked Warm Paper tokens and retired anti-patterns |
| Font CDN or system fonts only | CDN requests add a third-party dependency and vary by network; system stacks vary by OS and break the type roles | Three self-hosted `.woff2` families with locked roles |
| Two font families | Display serif, reading sans, and monospaced numbers have separate jobs; collapsing them weakens hierarchy and figure alignment | Three families, one job each |

## Consequences and reversibility

Positive outcomes:

- One token file and one contrast table govern every page, component, chart, and diagram.
- Both registers meet WCAG 2.1 AA with measured values, including an independent dark muted ink.
- Self-hosted fonts render the same in CI and on a reader's laptop, with no third-party font request.
- Theme switching happens before first paint, so readers never see a light flash on a dark screen or the reverse.

Costs and trade-offs:

- Dark mode needs its own values and re-verification when tokens change; it is not free from the light palette.
- Three self-hosted families add font assets and require real weights and subsets to keep page weight down.
- The padding and spacing scale is deliberately small. Layouts that need a value outside it should change the scale in a new ADR instead of adding one-off pixels.
- More than one accent per screen is a review failure. Where two things compete for signal, one has to move to ink or structure.

The names of the semantic tokens stay stable. Changing a hex value, adding a token, or adding a fourth family requires a superseding ADR and fresh contrast evidence. Implementation details such as font file paths, Tailwind mapping syntax, and the inline theme script belong to issues #12 and #13.

## Retired anti-patterns

The following are forbidden in components, page copy, diagrams, and media:

- Generic palette defaults: `#4338CA`, `#EEF2FF`, `#64748B`, `#CBD5E1`, and plotting defaults `#1F77B4`, `#D62728`, `#2CA02C`.
- Gradients as page or component backgrounds, glassmorphism cards, and drop shadows on flat editorial elements.
- Neon pill badges and rounded pill status badges; use a mono tag, a word, or weight instead.
- Emoji bullets, emoji status marks, and emoji icons; use a typographic mark or a word.
- Decorative AI-template iconography: brain icons, sparkles icons, rocket icons, and similar stock "AI" symbols. Zero instances are allowed.
- Raw hex colors, raw pixel spacing, raw radii, or raw millisecond durations inside components.
- Colour-only meaning, placeholder metrics, "coming soon" dead sections, and unverified claims.
- Type below the `16px` body, `14px` secondary, or `12px` caption floor, and more than one display title per screen.

## Verification

- Contrast ratios in this ADR were computed with the Python luminance script above on 2026-12-24. Every text/background pair passes `>= 4.5:1` in light and dark; UI boundaries and focus rings pass `>= 3:1` in light and dark.
- Token names and values match the Warm Paper Technical Spec in `AGENTS.md`.
- Validated YAML frontmatter, relative links, and repository hygiene with `check_hygiene.sh --dir .` before opening the PR.

## Non-goals

- No token engine, Tailwind wiring, or theme toggle implementation in this ADR; issue #12 owns that.
- No font fetching or `@font-face` implementation in this ADR; issue #13 owns that.
- No diagram geometry or SVG component rules in this ADR; ADR-003 owns that.
- No component library, illustration set, or icon pack in this ADR.

## Follow-ups and references

- Issue #8, this ADR: [docs(adr): write ADR-002](https://github.com/AbooSalh/asaleh-dev/issues/8).
- Implementation: issue #12 token engine and theme toggle, issue #13 self-hosted font stack, issue #14 minimal layout and navigation, issue #19 diagram frame, issue #20 MDX editorial components.
- Related decisions: [ADR-001](../architecture/ADR-001-stack-and-ia.md) and issue [#9](https://github.com/AbooSalh/asaleh-dev/issues/9) for ADR-003.
- Repository contracts: [AGENTS.md](../../AGENTS.md), [CONTRIBUTING.md](../../CONTRIBUTING.md), and the [visual design system skill](../../.agents/skills/visual-design-system/SKILL.md).
