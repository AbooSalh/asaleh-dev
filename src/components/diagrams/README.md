# Diagram Components (`ADR-003`)

Place one hand-authored inline `<svg>` component per file at `src/components/diagrams/<Name>.astro` (PascalCase). Do not ship client-side Mermaid, raster exports, or design-tool SVG dumps.

## Component Rules

- Root `<svg>` sets `width`, `height`, and `viewBox="0 0 W H"` at `1:1` (multiples of `10`), plus `role="img"`, `aria-label`, `aria-labelledby="<slug>-title"`, and `aria-describedby="<slug>-desc"`.
- Prefix every `<title>`, `<desc>`, and `<marker>` `id` with a page-unique `<slug>-` so multiple inline SVGs never collide in one document.
- Keep the canvas transparent (no background `<rect>`), snap boxes and `90°` orthogonal paths (`M`, `H`, `V`, `L`) to the `10px` grid, target `<= 12` boxes with a hard ceiling of `15`, and give every edge a verb label.
- Style marks exclusively with `src/styles/diagrams.css` role classes (`.dg-box`, `.dg-box--context`, `.dg-box--subject`, `.dg-edge`, `.dg-edge--context`, `.dg-edge--critical`, `.dg-arrow*`, `.dg-label*`, `.dg-num`). Never hardcode colours or theme overrides.

## Wrapping in `<DiagramFrame>`

Import `DiagramFrame.astro` (which loads `diagrams.css` automatically) and your diagram component using relative paths from the consuming MDX or Astro file (for example, from `src/content/systems/*.mdx`):

```mdx
import DiagramFrame from '../../components/mdx/DiagramFrame.astro';
import RequestFlow from '../../components/diagrams/RequestFlow.astro';

<DiagramFrame
  figure="Figure 2.1"
  caption="A client request reaches Postgres only through the API."
>
  <RequestFlow />
  <p slot="key">Key: solid outline = primary node; shaded teal outline = subject subsystem.</p>
</DiagramFrame>
```

Supply the `key` slot whenever a diagram mixes more than one box or edge role. Full specification: `docs/design-system/ADR-003-diagram-standard.md`.
