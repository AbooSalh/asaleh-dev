# AGENTS.md — Engineering & Visual Design Contract (`asaleh.dev`)

This file governs every human and AI contributor working in `AbooSalh/asaleh-dev`.

---

## 1. Canonical Public Identity

- **Name:** Ahmed Saleh
- **Domain:** `https://asaleh.dev` (never use expired `abosaleh.site`)
- **GitHub:** `https://github.com/AbooSalh`
- **LinkedIn:** `https://www.linkedin.com/in/ahmed-saleh-swe/`
- **Email:** `a.saleh.dev@gmail.com` (never commit personal phone numbers or private emails)
- **LeetCode:** `https://leetcode.com/u/Unix69/`
- **Location:** Alexandria, Egypt (AIU B.Sc. Computer Science, ABET-accredited, graduating May 2027)

---

## 2. Visual Design System Contract (Warm Paper Technical Spec)

Every color, spacing step, radius, and type size must live in CSS tokens — never raw hex values or ad-hoc pixel numbers inside components.

### Primary Light Register (Default)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--paper` | `#FBFAF7` | Page canvas |
| `--surface` | `#F3F1EC` | Subtle callout / code surface (8% tint max) |
| `--ink` | `#16181D` | Primary text, primary diagram strokes (17.01:1 on paper) |
| `--ink-muted` | `#5C6169` | Captions, metadata, secondary axis/diagram context (5.97:1) |
| `--line` | `#D8D3C8` | 1px hairlines, table rules, dividers (never text) |
| `--accent-structure` | `#0F5B4E` | Section numerals, links, active rules, diagram critical path (7.66:1) |
| `--accent-signal` | `#B5482B` | At most ONE signal callout/warning per viewport (5.12:1) |
| `--pass` | `#2F6B4F` | Verified passing checks/metrics (paired with label/symbol, never color alone) |
| `--warn` | `#B5482B` | Warning / trade-off limit |
| `--brass` | `#C9A227` | Non-text mark only, max twice per page |
| `--data-grey` | `#B9B4A9` | De-emphasised context marks only (never text) |

### Derived Dark Register (Toggle)
- Must preserve WCAG 2.1 AA contrast (`>= 4.5:1` body text, `>= 3:1` UI boundaries and focus rings) with its own light muted ink (never reuse `#5C6169` on dark surfaces).

### Retired Anti-Patterns (Strictly Forbidden)
- `#4338CA` default purple, `#64748B` / `#CBD5E1` generic framework greys, neon pill badges
- Background gradients, glassmorphism cards, drop shadows on flat editorial elements, emoji bullets
- Raw hex colors inside components, unverified placeholder metrics, "coming soon" dead sections

---

## 3. Typography & Web UI Floors

- **Self-hosted `.woff2` fonts only** (no external CDN font links in production): Display + Reading + Mono (tabular figures `font-variant-numeric: tabular-nums` in all tables, KPIs, and diagrams).
- **Floors:** `16px` body minimum (1.5–1.6 line height, `60–75ch` reading measure), `14px` secondary, `12px` absolute floor for captions/timestamps.
- **Accessibility & States:** `44x44px` minimum hit targets, `2px` visible focus ring (`offset 2px`), `prefers-reduced-motion` respected, and every interactive view must implement Empty, Loading, Error, Success, Disabled, and Long-Content states.
- **Verification:** Check rendered output at `320px`, `768px`, and `1440px` in both light and dark themes.

---

## 4. Diagram Drawing Rules (`diagrams.md`)

- **Format:** Vector SVG or build-time custom-themed Mermaid (`theme: base` mapped to design tokens) wrapped in a click-to-zoom `<DiagramFrame>` with a caption stating the single idea.
- **Canvas Limit:** Max `12–15` boxes per diagram. Split larger architectures into Level-0 overview + focused subsystem diagrams.
- **Geometry:** Single flow direction (`LR` for data flow/sequence, `TB` for hierarchy), `90°` orthogonal routing, snapped to a `10px` grid, equal heights per row / widths per column.
- **Semantics & Restraint:** Every edge carries a verb label (`routes`, `validates`, `emits`). Maximum **3 colors** (`--ink`, `--ink-muted`, `--accent-structure`). No solid filled boxes with reversed text (`8%` tint max for subject subsystem), no gradients, no drop shadows, no sketch style.

---

## 5. Git & Hygiene Rules

- Never push directly to `main`. Every change starts from a tracked GitHub Issue (`<type>/<issue-id>-<short-slug>`).
- Use Conventional Commits (`feat`, `fix`, `docs`, `design`, `content`, `infra`, `ci`, `refactor`, `chore`).
- Never commit secrets, real `.env` files, or private files from `personal-os`.
