# Web UI: pages, screens, components, forms

*On `asaleh.dev`, the Warm Paper Technical Spec tokens in `AGENTS.md` / ADR-002 are canonical; the token names below describe the same roles.*

A screen is designed when every state is designed and every value comes from a token. A component that looks right in one state and has no empty, loading or error state is half a component.

## Tokens, not values

Colour, spacing, radius, shadow, type size and duration live in one token file. A component that contains a raw hex, a raw pixel radius or a raw millisecond is a defect, because the next change will miss it.

    --paper, --surface, --ink, --ink-muted, --line
    --accent-structure, --accent-signal, --pass, --warn
    --space-1..8: 4, 8, 12, 16, 24, 32, 48, 64 px
    --radius-1: 4px, --radius-2: 8px  (0 if the concept says 0)
    --text-body: 16px, --text-small: 14px, --text-caption: 12px
    --text-title: 24px, --text-display: 32px, --duration: 150ms

If the product already has tokens, use them. Restyling an existing product in a new palette is not a design improvement; it is a regression with a theme.

## Type and measure

- Body 16 px minimum, 1.5 line height, 60-75 characters per line (`max-width: 65ch` on prose).
- Secondary 14 px, captions 12 px. Nothing below 12 px, ever.
- One display size per screen. Two competing titles means the screen has two jobs.
- `rem` for sizes, `px` for hairlines. Browser zoom must scale everything.
- No `letter-spacing` on Arabic; logical properties for direction (`margin-inline`, `padding-inline`, `inset-inline`).

## Layout

- Grid from `core-layout.md`: container 1200 px maximum, 12 columns, 24 px gutter; 8 columns at 768; one column at 320.
- Space in steps from the scale. A 13 px gap is a gap nobody decided.
- Content at 320 px: nothing scrolls horizontally, no fixed widths, no truncated primary actions.
- Density is a decision: a data table wants tight rows, a settings page wants air. Say which this screen is.

## Every state, designed

| State | Requirement |
|---|---|
| Empty | says what this area is for and the one action that fills it |
| Loading | a skeleton that matches the final layout, or a spinner in the area that is loading, never a full-page overlay for a partial load |
| Partial | what arrived is shown, what did not is named, and the retry is on the failed part |
| Error | what happened, what it means, what to do next, and a way to retry; never a bare "Something went wrong" |
| Success | confirmation of the specific thing that happened, not a generic toast |
| Disabled | visibly disabled, with the reason available; disabled is not read-only and read-only is not disabled |
| Permission | what the user cannot do and who can, not a blank page |
| Offline | the last known state, marked with when it was last known |
| Long content | wrapping, truncation with a way to see the rest, and a layout that survives a 60-character name |
| Focus | a visible ring, 2 px, offset 2 px, on every interactive element, never `outline: none` without a replacement |

A screen without its empty and error states is not designed; it is a demo.

## Forms

- Label above the field, always visible. A placeholder is not a label.
- The error sits next to the field, says what is wrong and how to fix it, and does not clear the field.
- Validate on submit, and on blur after the first submit attempt. Never on every keystroke.
- Required is marked; optional is marked only when most fields are required.
- One primary action per form. The destructive action is separated, and it confirms.
- Autocomplete, `inputmode` and `type` set so a phone keyboard matches the field.

## Tables and lists

- Survive 320 px: either the row becomes a stacked card, or the table scrolls inside its own container with the first column pinned. Never the whole page.
- Numbers right-aligned with tabular figures; text left-aligned.
- Sort and filter state is visible, and the count of what is shown is stated.
- Row actions in one place, not scattered across the row's cells.

## Accessibility

- Contrast 4.5:1 for text, 3:1 for UI boundaries, icons that carry meaning and focus rings.
- Hit target 44 x 44 px minimum, 8 px apart.
- Keyboard: every action reachable, in a sensible order, with a visible focus.
- No colour-only meaning: pair it with a word, an icon shape or a position.
- Alt text for informative images, empty `alt` for decorative ones, and `aria-hidden` on the decorative glyph.
- Motion 150-200 ms for state changes, 0 for anything that moves more than a small distance; respect `prefers-reduced-motion`.

## Verification

1. Screenshot at 320, 768 and 1440, device pixel ratio 2, and look at all three.
2. Measure the rendered type from the screenshot or the computed style, not from the stylesheet: the cascade, a `rem` base and a user's zoom all change it.
3. Tab through the screen with a keyboard and screenshot the focus ring.
4. Check contrast on the rendered colours: a token over a gradient is not the token.
5. Trigger each state deliberately: empty, loading, error, permission, long content. If a state cannot be triggered, it does not exist.

## Anti-patterns

Gradients as backgrounds, glass cards, emoji icons, a shadow on everything, a modal for what a page can do, a toast for an error the user must act on, disabled buttons with no explanation, a spinner where a skeleton belongs, and a "coming soon" panel where an empty state belongs.
