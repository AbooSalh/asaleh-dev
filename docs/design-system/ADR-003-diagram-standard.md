---
title: "ADR-003: Vector SVG and custom-themed Mermaid diagram standard"
status: Accepted
date: 2026-12-24
deciders:
  - Ahmed Saleh
related_issues:
  - 9
  - 19
  - 21
  - 22
  - 23
  - 25
  - 26
  - 35
related_adrs:
  - ADR-001
  - ADR-002
---

# ADR-003: Vector SVG and custom-themed Mermaid diagram standard

## Context and constraints

`asaleh.dev` uses architecture diagrams inside System Design Documents and blog posts to show structure, data flow, and request paths. Readers scan them on laptops and phones in light and dark themes. A diagram that is blurry, off-grid, or coloured with a library preset reads as filler next to the written system decisions.

The constraints that shape this record:

- Colours and type come from ADR-002. Diagrams do not add a palette, a font, or a dark-mode override of their own.
- The site is static Astro output on Cloudflare Pages (ADR-001). Diagram rendering must not add a client-side Mermaid bundle or a headless Chromium step to CI.
- Theme choice is resolved before first paint. Inline SVG has to switch with the page through CSS custom properties, not through a re-render or a second asset.
- Pages have zero horizontal scroll at `320px`. A diagram that cannot fit at `320px` scrolls inside its own frame, and its labels keep at least `12px` at rendered size.
- One person maintains the site. A diagram source versioned as a component beside the content is easier to review and keep accurate than an exported binary.
- Diagrams carry real architectural claims, so every one needs a single-idea caption, accessible names, and keyboard zoom.

Issue #19 builds the diagram pipeline and `<DiagramFrame>`. Issues #21–#23 and #25–#26 author diagrams under this standard. This ADR locks the format, authoring rules, and review checklist those issues follow.

## Decision

I am locking the diagram standard as follows:

1. Production diagrams are hand-authored semantic inline `<svg>` inside one `.astro` component per diagram under `src/components/diagrams/`. They render into the static HTML, not through `<img>`, `<object>`, or a CSS background.
2. Every diagram is wrapped in `<DiagramFrame>` from #19, which supplies the figure number, single-idea caption, optional reading key, and zoom lightbox. This ADR defines the frame's required behaviour and styling contract; prop names and implementation belong to #19.
3. Diagram colour comes only from ADR-002 tokens through the role classes in `src/styles/diagrams.css`. `src/styles/tokens.css` stays the only file with hex values. Diagram components carry no raw colour values and no theme-specific rules.
4. Custom-themed Mermaid (`theme: base` with `themeVariables`) is documented below as an optional authoring reference only. It is never a runtime dependency, a committed output format, or a required headless-browser CI step.
5. Raster exports (PNG, JPEG, WebP) are not used for architecture schematics.
6. Geometry, type, colour roles, accessibility, and review follow the rules below.

## Format policy

| Format | Role | Reason |
| :--- | :--- | :--- |
| Hand-authored inline `<svg>` `.astro` component | Production | Static HTML; CSS custom properties switch with the theme; exact `10px` grid and orthogonal paths; DOM `<title>`/`<desc>`; zero client JS; zero Chromium in CI |
| Build-time Mermaid with `theme: base` and `themeVariables` | Optional future reference | Default theme rejected; token resolution and layout still need a build step, and grid, bend, and label-placement rules stay manual. Use for sketching, not committed output. |
| Client-side Mermaid | Rejected | Ships a parser and renderer, risks theme flash and default styling, and depends on browser layout |
| PNG, WebP, or JPEG export | Rejected | Blurs on zoom, bakes one palette for one theme, ignores token changes, duplicates text in an image |
| draw.io, Excalidraw, or Figma | Sketch-only, exports rejected | Sketches are allowed for planning; exported files are not committed because the source drifts from the repository, presets carry default colours and shadows, and tokens are baked in |

### Inline SVG component contract

#### Root element and metadata

- File: `src/components/diagrams/<Name>.astro`, PascalCase, one diagram per file.
- The root `<svg>` declares `width`, `height`, and `viewBox="0 0 W H"` with the same `W` and `H`, both multiples of `10`. It renders at `1:1`; see "Type and labels".
- The root has `role="img"`, `aria-label="..."`, `aria-labelledby="<slug>-title"`, and `aria-describedby="<slug>-desc"`.
- The first children are `<title id="<slug>-title">` and `<desc id="<slug>-desc">`, one per line. The `<slug>` prefix is unique per diagram on a page: several inline SVGs share one document namespace, so `<title>` and `<marker>` IDs must not collide.
- No `<image>`, `<foreignObject>`, `<script>`, inline event handler, embedded data URI, or `<style>` tag with raw colours.
- No background rectangle. The SVG canvas is transparent so the page surface shows through.
- Elements carry geometry attributes (`x`, `y`, `width`, `height`, `d`, `viewBox`) and `marker-end`; colour, stroke, and type come from role classes.

#### Role classes and colour

`src/styles/diagrams.css` defines the role classes once and reads only ADR-002 custom properties. No other diagram stylesheet exists.

| Class | Fill | Stroke | Notes |
| :--- | :--- | :--- | :--- |
| `.dg-box` | none | `var(--ink)`, `1px` | Primary box or boundary |
| `.dg-box--context` | none | `var(--ink-muted)`, `1px` | Context box outside the subject |
| `.dg-box--subject` | `var(--accent-structure)` at `fill-opacity: 0.08` | `var(--accent-structure)`, `1px` | Subject subsystem; at most one per diagram, `8%` tint cap |
| `.dg-edge` | none | `var(--ink)`, `1px` | Primary edge |
| `.dg-edge--context` | none | `var(--ink-muted)`, `1px` | Secondary edge that is not the point |
| `.dg-edge--critical` | none | `var(--accent-structure)`, `2px` | One highlighted path per diagram |
| `.dg-arrow` | `var(--ink)` | | Arrowhead for `.dg-edge` |
| `.dg-arrow--context` | `var(--ink-muted)` | | Arrowhead for `.dg-edge--context` |
| `.dg-arrow--critical` | `var(--accent-structure)` | | Arrowhead for `.dg-edge--critical` |
| `.dg-label` | `var(--ink)` | | Word labels; `--font-reading` at `14px` default |
| `.dg-label--context` | `var(--ink-muted)` | | Labels on context shapes |
| `.dg-label--critical` | `var(--accent-structure)` | | Label on the critical path only |
| `.dg-label--small` | inherits | | `12px` floor for a short secondary annotation |
| `.dg-num` | inherits | | Numerals inside `.dg-label` (on a `<tspan>`) or alongside it; `--font-mono` with tabular numerals |

Rules:

- At most three colours in one diagram: `--ink`, `--ink-muted`, `--accent-structure`. Other ADR-002 tokens (`--accent-signal`, `--warn`, `--pass`, `--brass`, `--data-grey`, `--line`, `--surface`, `--paper`) never appear in diagram marks. `--paper` and `--surface` show only through the transparent canvas or the frame around it.
- Flat only: no gradients, filters, drop shadows, masks, patterns, glow, or 3D.
- No solid fill behind reversed text. A fill is `none` or the one `8%` `--accent-structure` tint.
- Colour never carries meaning alone. The critical path also has a `2px` stroke, an arrowhead, and a verb label; the subject box has its label and the caption.
- One class set covers both registers. `.dg-box` reads `--ink`, which resolves to the light value under `:root` and the derived dark value under `[data-theme="dark"]`. Diagram CSS and SVG carry no `@media (prefers-color-scheme ...)` rule and no theme selector.

```css
/* src/styles/diagrams.css: role classes only; values come from tokens.css (ADR-002). */
.dg-box {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1;
}
.dg-box--context {
  stroke: var(--ink-muted);
}
.dg-box--subject {
  fill: var(--accent-structure);
  fill-opacity: 0.08;
  stroke: var(--accent-structure);
}
.dg-edge {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1;
}
.dg-edge--context {
  stroke: var(--ink-muted);
}
.dg-edge--critical {
  stroke: var(--accent-structure);
  stroke-width: 2;
}
.dg-arrow {
  fill: var(--ink);
}
.dg-arrow--context {
  fill: var(--ink-muted);
}
.dg-arrow--critical {
  fill: var(--accent-structure);
}
.dg-label {
  fill: var(--ink);
  font-family: var(--font-reading);
  font-size: var(--text-secondary);
  font-weight: 500;
}
.dg-label--context {
  fill: var(--ink-muted);
}
.dg-label--critical {
  fill: var(--accent-structure);
}
.dg-label--small {
  font-size: var(--text-caption);
}
.dg-num {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}
```

#### Worked example

```astro
---
// src/components/diagrams/RequestFlow.astro
const width = 660;
const height = 180;
---

<svg
  width={width}
  height={height}
  viewBox={`0 0 ${width} ${height}`}
  role="img"
  aria-label="Request flow from client to Postgres"
  aria-labelledby="request-flow-title"
  aria-describedby="request-flow-desc"
>
  <title id="request-flow-title">Request flow from client to Postgres</title>
  <desc id="request-flow-desc">
    A client calls the API, and the API persists the request in Postgres.
  </desc>

  <defs>
    <marker
      id="request-flow-arrow"
      markerUnits="userSpaceOnUse"
      markerWidth="8"
      markerHeight="8"
      refX="8"
      refY="4"
      orient="auto"
    >
      <path class="dg-arrow" d="M0 0 L8 4 L0 8 Z" />
    </marker>
  </defs>

  <rect class="dg-box" x="20" y="60" width="140" height="60" />
  <rect class="dg-box dg-box--subject" x="260" y="60" width="140" height="60" />
  <rect class="dg-box" x="500" y="60" width="140" height="60" />

  <path class="dg-edge" d="M160 90 H260" marker-end="url(#request-flow-arrow)" />
  <path class="dg-edge" d="M400 90 H500" marker-end="url(#request-flow-arrow)" />

  <text class="dg-label" x="90" y="95" text-anchor="middle">Client</text>
  <text class="dg-label" x="330" y="95" text-anchor="middle">API</text>
  <text class="dg-label" x="570" y="95" text-anchor="middle">Postgres</text>
  <text class="dg-label" x="210" y="80" text-anchor="middle">calls</text>
  <text class="dg-label" x="450" y="80" text-anchor="middle">persists</text>
</svg>
```

The example's boxes, endpoints, and bends are multiples of `10`. Its caption in `<DiagramFrame>` states the single idea, for example: "Figure 2.1. A client request reaches Postgres only through the API." The file defines no colours; the three token roles come from `diagrams.css`.

#### Geometry and routing

- Grid: `10px`. Every box `x`, `y`, `width`, and `height`, every edge endpoint, and every bend is a multiple of `10`.
- Text baselines are derived, not grid coordinates: a `14px` box label sits `5px` below the box centre, and an edge label baseline sits `10px` above its line.
- Boxes in one row share a height; boxes in one column share a width. A box leaves at least `10px` padding each side of its label and stays on one line; widen the box instead of wrapping.
- One direction per diagram: `LR` for data flow and sequence, `TB` for hierarchy. Mixed directions on one canvas are rejected.
- Connector paths are orthogonal only, using `M`, `H`, `V`, and `L` with right-angle bends. No `C`, `Q`, `A`, connector diagonals, rounded corners, or free-floating connector lines. Arrowhead marker geometry inside `<marker>` is exempt and may use diagonal `L` segments, as in the worked example.
- One bend maximum between two boxes: straight or one L-shaped corner. Reorder boxes to avoid crossings; a remaining crossing gets no bridge or jump.
- Every edge has one arrowhead at the destination (`marker-end`) and one verb label in the arrow direction (`calls`, `validates`, `emits`). An edge without a label is a review failure.
- An edge label sits centred on a straight segment, `10px` clear of the stroke, with no background rectangle or halo. If the segment is too short for the label, widen the gap or reroute; never shrink the label below the floor.
- Arrowheads are `8x8` user units with `markerUnits="userSpaceOnUse"`, `refX="8"`, `refY="4"`, and `orient="auto"`. Each stroke role gets its own marker in `<defs>` with a slug-prefixed ID.

#### Canvas and complexity limits

| Limit | Rule |
| :--- | :--- |
| Boxes per diagram | Target `<= 12`, hard ceiling `15`. Above `12`, check whether the idea splits. |
| Edges per diagram | Hard ceiling `15`. |
| Subsystem groups | `3` max. A group uses a `.dg-box--context` outline and a label, never a filled panel. |
| Split pattern | A system over the limit gets a Level-0 overview plus one subsystem diagram per subject. Each keeps one idea, its own caption, and its own figure number; captions cross-reference the companion figure. |
| Reading key | Required when a diagram uses more than one box or edge kind. It sits outside the SVG canvas, in `<DiagramFrame>`'s margin. |
| Single idea | The caption states the path or structure the reader should follow. If the caption needs "and", the diagram is probably two ideas. |

#### Type and labels

- Word labels use `--font-reading` (Inter 500) through `.dg-label`. ADR-002 assigns reading text and labels to `--font-reading`.
- Numbers, axis ticks, and figure numbers use `--font-mono` (IBM Plex Mono 500) with `font-variant-numeric: tabular-nums`. Inside the canvas apply `.dg-num` on a `<tspan>` or alongside `.dg-label`; `<DiagramFrame>` sets figure numbers in `--font-mono`. This follows ADR-002 and `diagrams.md` ("numbers in a diagram use the number family, not the label family").
- Size is `var(--text-secondary)` (`14px`) by default. `.dg-label--small` uses `var(--text-caption)` (`12px`) only for a short secondary annotation and never goes below `12px` at rendered container width.
- Box labels are nouns or noun phrases of one to three words (`API`, `Postgres`, `Token cache`). Edge labels are verb phrases in the arrow direction. No file paths, class names, ticket IDs, or sentences inside the canvas; those belong in the caption, prose, or decision record.
- The root SVG renders at `1:1`: its `width` and `height` attributes equal its `viewBox` values, and CSS does not shrink it. `<DiagramFrame>` wraps it in a container with `overflow-x: auto; max-width: 100%`. At `320px` the diagram scrolls inside its frame, labels keep their designed pixel size, and the page never scrolls sideways.
- Design width should fit the content column at `1440px` where possible. A wider diagram keeps its frame scroll at that breakpoint rather than forcing page overflow.

#### Accessibility, caption, and frame contract

- `<title>` names the diagram; `<desc>` states its single idea in one sentence. Both IDs are paired with the root SVG's `aria-labelledby` and `aria-describedby`, and `aria-label` repeats the short name as a fallback.
- `<DiagramFrame>` from #19 provides:
  - A figure number (`Figure <section>.<index>`) in `--font-mono` and a one-sentence caption stating the single idea.
  - An optional reading key slot outside the canvas, used when a diagram has more than one box or edge kind.
  - A real `<button>` zoom trigger with a `44x44px` minimum target, an accessible name that includes the figure number, and the standard `2px` `--accent-structure` focus ring with `2px` offset.
  - A native `<dialog>` lightbox opened by click, `Enter`, or `Space` and dismissed by `Esc` or a `44x44px` close button. Focus stays inside the open dialog and returns to the trigger on close. `prefers-reduced-motion: reduce` removes transition and zoom animation.
  - The lightbox keeps the diagram in the same document theme. It never recolours or swaps in a baked-hex copy.
- Never put `aria-hidden` on a diagram that carries meaning. A purely decorative mark is not a diagram and gets no frame.

### Optional Mermaid reference

Mermaid is kept only as an authoring reference for drafting a diagram quickly. Committed diagrams remain inline SVG components under the rules above. The default Mermaid theme is rejected.

If a future issue builds a static Mermaid step, it must set `theme: base` with every `themeVariables` colour resolved from `src/styles/tokens.css` for each register, emit static inline SVG with token-backed role classes (or light and dark variants switched by `[data-theme]`), and add no client-side Mermaid runtime and no headless Chromium, Puppeteer, Playwright, or `mermaid-cli` dependency to builds or CI. Mermaid's automatic layout also does not guarantee the `10px` grid, one-bend routing, or `12px` label floor, so treat its output as a draft and re-author against the checklist.

| Mermaid `themeVariables` | ADR-002 token | Note |
| :--- | :--- | :--- |
| `primaryColor` | `--paper` | Node and main fill; keep flat |
| `primaryTextColor` | `--ink` | |
| `primaryBorderColor` | `--ink` | |
| `lineColor` | `--ink-muted` | Secondary edges |
| `secondaryColor` | `--surface` | |
| `tertiaryColor` | `--paper` | |
| `background` | `--paper` | |
| `mainBkg` | `--paper` | |
| `nodeBorder` | `--ink` | |
| `clusterBkg` | `--paper` | |
| `clusterBorder` | `--ink-muted` | |
| `edgeLabelBackground` | `--paper` | |
| `titleColor` | `--ink` | |
| `textColor` | `--ink` | |
| `fontFamily` | `--font-reading` | Reading label family; numeric spans re-authored with `--font-mono` |
| `fontSize` | `14px` | `12px` floor |

```yaml
# Authoring reference only. Not committed output and not a build step.
# Each <--token> placeholder is resolved from src/styles/tokens.css at build time.
---
config:
  theme: base
  themeVariables:
    darkMode: false
    primaryColor: "<--paper>"
    primaryTextColor: "<--ink>"
    primaryBorderColor: "<--ink>"
    lineColor: "<--ink-muted>"
    secondaryColor: "<--surface>"
    tertiaryColor: "<--paper>"
    background: "<--paper>"
    mainBkg: "<--paper>"
    nodeBorder: "<--ink>"
    clusterBkg: "<--paper>"
    clusterBorder: "<--ink-muted>"
    edgeLabelBackground: "<--paper>"
    titleColor: "<--ink>"
    textColor: "<--ink>"
    fontFamily: "<--font-reading>"
    fontSize: "14px"
---
flowchart LR
  client[Client] -->|calls| api[API]
  api -->|persists| db[(Postgres)]
```

The light register uses `darkMode: false` with light values. A dark variant resolves the dark register from `tokens.css` rather than turning on Mermaid's `darkMode: true` defaults.

## Reusable diagram PR checklist

Copy this block into every PR or issue that adds or edits a diagram, including `S2.4`–`S2.6` and `S3.3`–`S3.4`. Every item is checkable from the diff and the rendered page.

```markdown
### Diagram review checklist (ADR-003)

- [ ] Single idea stated in the caption; figure number present; caption says what to look at.
- [ ] Box count <= 12 target (hard ceiling 15); edges <= 15; subsystem groups <= 3; larger systems split into Level-0 plus subsystem diagrams.
- [ ] One direction per diagram: `LR` for flow or sequence, `TB` for hierarchy.
- [ ] Box coordinates, sizes, endpoints, and bends sit on the `10px` grid; equal heights per row and widths per column.
- [ ] Connector paths are orthogonal only (`M`, `H`, `V`, `L`), one bend maximum, no curves, connector diagonals, or bridges; arrowhead marker geometry may use diagonals.
- [ ] Every edge has a verb label in the arrow direction, `10px` clear of the line, with no background rectangle or halo.
- [ ] At most three colours: `--ink`, `--ink-muted`, `--accent-structure`. Token-only role classes; no hex, `rgb()`, named colours, or theme selectors.
- [ ] Fills are `none` or one `8%` `--accent-structure` tint; no solid fills, reversed text, gradients, filters, or shadows.
- [ ] Word labels use `--font-reading`; numerals and figure numbers use `--font-mono` with `tabular-nums`; labels are `14px` default and never below `12px`; measured at rendered container width.
- [ ] Root SVG has `width`, `height`, `viewBox` at 1:1, `role="img"`, `aria-label`, `aria-labelledby` with `<title>`, and `aria-describedby` with `<desc>`; IDs are slug-prefixed and unique on the page.
- [ ] No `<image>`, `<foreignObject>`, `<script>`, inline handlers, or embedded data URIs; transparent canvas with no background rect.
- [ ] Reading key sits outside the canvas in `<DiagramFrame>` when more than one box or edge kind exists.
- [ ] Diagram scrolls inside `<DiagramFrame>` at `320px`; page has zero horizontal scroll.
- [ ] `<DiagramFrame>`: real button with `44x44px` target and `2px` focus ring; `Enter`/`Space` opens, `Esc` closes, focus returns to the trigger, close button `44x44px`; reduced motion respected.
- [ ] Rendered at `320px`, `768px`, and `1440px` in light and dark themes; both registers use ADR-002 tokens and pass contrast.
- [ ] No client-side Mermaid bundle, no `mermaid-cli`/Chromium/Playwright diagram step in build or CI, no raster or design-tool exports.
```

## Colour evidence

Every diagram colour comes from an ADR-002 pair whose measured contrast already passes WCAG 2.1 AA. The relevant values recorded in ADR-002:

| Token | Light on `--paper` | Light on `--surface` | Dark on `--paper` | Dark on `--surface` | Use in diagrams |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--ink` | 17.01:1 | 15.73:1 | 17.01:1 | 15.25:1 | Labels, primary boxes and edges |
| `--ink-muted` | 5.97:1 | 5.52:1 | 8.66:1 | 7.76:1 | Context boxes, edges, and labels |
| `--accent-structure` | 7.66:1 | 7.08:1 | 8.07:1 | 7.24:1 | Critical path, subject outline and tint, focus ring |

All three clear the `4.5:1` text threshold and the `3:1` non-text threshold in both registers. The `8%` tint never carries text or a boundary on its own; the box outline and label carry it.

## Alternatives considered

| Option | Why it was rejected | What this ADR uses instead |
| :--- | :--- | :--- |
| Client-side Mermaid with default theme | Ships a parser and renderer, applies its own palette and typography, and cannot guarantee the grid or accessible metadata | Hand-authored inline SVG with role classes |
| Build-time Mermaid through headless Chromium as a required step | Adds Chromium, Puppeteer, or Playwright to CI, slows builds, still needs token substitution, and still misses grid and label rules | Mermaid kept as optional authoring reference only |
| Raster PNG or WebP diagrams | Blur on zoom, bake one theme, and need re-export whenever a token changes | Inline SVG switched by CSS custom properties |
| draw.io, Excalidraw, or Figma exports | Source lives outside the repo, presets carry default shadows and colours, and review cannot see coordinate intent | Versioned `.astro` component beside the content |
| JavaScript diagram library at runtime | Adds client JS and hydration to a static site and renders after first paint | Static inline SVG in the HTML response |
| Freely scaled SVG (`width: 100%` with no minimum) | Labels shrink below the `12px` floor at `320px` | `1:1` SVG with horizontal scroll inside `<DiagramFrame>` |

## Consequences and reversibility

Positive outcomes:

- One token file controls both themes. A theme switch updates every diagram with no re-export.
- Diagram markup is versioned text, reviewable in diffs, and carries `<title>` and `<desc>` in the DOM.
- No Mermaid bundle reaches the browser, and no headless browser enters CI for diagrams, so builds stay static.
- The `10px` grid, verb labels, and `12px` floor keep diagrams legible at every supported width and in both registers.

Costs and trade-offs:

- Hand authoring means manual coordinates and edge routing; every diagram is a deliberate layout rather than an automatic render.
- The `12–15` box ceiling turns large systems into several diagrams with cross-references, which is more content to keep in sync.
- Structural changes mean editing coordinates and re-running the visual checks; there is no auto-layout to fall back on.
- `src/styles/diagrams.css` and `<DiagramFrame>` must land in #19 before the first diagram ships.

Reversibility:

- If manual layout becomes the bottleneck, add a build-time static SVG generator that emits the same role classes and token references. The output contract stays unchanged.
- Revisit Mermaid only if a static, token-resolved build step can meet this checklist without adding a headless browser to CI.
- Token names stay stable. Adding a fourth diagram colour or a new role class is a superseding ADR, not a local exception.

## Verification

Verified on 2026-12-24 for this ADR:

- YAML frontmatter parses and every relative link resolves inside the repository.
- Every token name referenced in the role table and Mermaid mapping exists in ADR-002.
- The worked example keeps all box coordinates, sizes, edge endpoints, and bends on the `10px` grid and contains no raw colour values.
- `check_hygiene.sh --dir .` passed.

Rendered verification belongs to the diagram PRs that use the checklist: `320px`, `768px`, and `1440px` in light and dark, label size measured at container width, keyboard traversal through the lightbox, zero page horizontal scroll, and `pnpm check` and `pnpm build` once #10 lands.

## Non-goals

- No `<DiagramFrame>` or diagram stylesheet implementation in this ADR; issue #19 owns both.
- No SDD or blog diagrams in this ADR; issues #21–#23 and #25–#26 own the content.
- No Mermaid build pipeline, `mermaid-cli`, Puppeteer, or Playwright dependency for diagrams.
- No chart, data-visualisation, or OG-card rules; those belong to separate guidance.
- No new colour, spacing, or type tokens; ADR-002 owns tokens.
- No committed draw.io, Excalidraw, Figma, or raster diagram files.

## Follow-ups and references

- Issue #9, this ADR: [docs(adr): write ADR-003](https://github.com/AbooSalh/asaleh-dev/issues/9).
- Implementation: issue [#19](https://github.com/AbooSalh/asaleh-dev/issues/19) for the diagram pipeline, role stylesheet, and `<DiagramFrame>` lightbox.
- Diagram authors: SDDs #21–#23, blog posts #25–#26, and the visual and accessibility audit in #35.
- Related decisions: [ADR-001](../architecture/ADR-001-stack-and-ia.md) and [ADR-002](./ADR-002-tokens-and-typography.md).
- Repository contracts: [AGENTS.md](../../AGENTS.md), [CONTRIBUTING.md](../../CONTRIBUTING.md), the [delivery workflow](../../.agents/skills/asaleh-dev-delivery/SKILL.md), and [diagram rules](../../.agents/skills/visual-design-system/references/diagrams.md).
