# Worked concepts

Five derivations from five different kinds of source: an animal, a film, a material, an era, an object. Each gives the four elements at real values, what it does to a cover, a figure and a table, and the line that would make it cheap.

The contrast ratios are measured against the example's own paper; anything under 4.5:1 is a mark, never text. These are examples of the method in `concepts.md`, not palettes to copy: a document that reuses the duck because this file named it is a template.

---

## 1. An animal: a yellow duck

**Source.** A report on a model that keeps working when traffic floods it: it floats, it stays upright, it is cheerful about a bad month. A duck is round, buoyant and waterproof.

**Concept, in one line.** This report is a yellow duck: a small, cheerful, waterproof thing that floats.

**Why it earns its place.** A portfolio report read by someone who will compare it with others; the metaphor is the finding.

| Element | Value | Job |
|---|---|---|
| Paper | `#FFFDF6` warm cream | the page |
| Ink | `#26241C` (15.27:1) | body, primary series |
| Structure | `#1F6F78` pond teal (5.73:1) | numerals, rules, links |
| Signal | `#E8792B` beak orange (2.87:1, marks only) | the one mark per spread |
| Source accent | `#F5C518` bill yellow (1.60:1, fills only) | the motif |
| Muted | `#5A574C` (7.11:1) | captions, axis labels |
| Display | Fredoka 500 (OFL) | titles |
| Reading | Nunito Sans 400 (OFL) | body |
| Numbers | IBM Plex Mono 500 (OFL) | every figure |

**Shape.** 6 mm radius on panels, 0 elsewhere; rules at 1.5 pt; a circle is the only closed form. Water is two 1.5 pt arcs, never a gradient.

**Motif.** One 6 mm filled circle of bill yellow in the margin column on every section opener, and once on the cover. It is the duck's body. Once per page.

**Cover.** Title in Fredoka at 44 pt; the finding as one number in IBM Plex Mono at 64 pt; the bill-yellow circle at the foot of the title block, 6 mm, doing the job a rule would otherwise do. No illustration of a duck anywhere.

**Figure.** Uptime under load: the surviving series in pond teal at 1.5 pt, the failed baseline in `#B9B4A9`, one annotation at the flood point with a 4 mm bill-yellow dot. The dot is the motif's only appearance in the figure system.

**Table.** Header rule 1.5 pt in pond teal, hairlines 0.5 pt in `#E3DCCB`, figures in mono, the improved row marked with a 4 mm bill-yellow square in its first cell.

**Where it goes cheap.** A drawn duck, a duck emoji, a pond-blue gradient, wavy water bands on every page, a second yellow circle, rounded corners on every table cell. The metaphor is buoyancy, not a bird.

---

## 2. A film: a bat signal

**Source.** A security review: one weakness in a dark surface, found because something was looking for it. The signal is a circle of light in a black sky.

**Concept, in one line.** This review is a bat signal: one circle of light, held on the thing that should not have been there.

**Why it earns its place.** An occasional deliverable for a client who will be persuaded by the finding, not the file.

| Element | Value | Job |
|---|---|---|
| Paper | `#F4F1EA` newsprint | the page |
| Ink | `#0B0B0C` (17.44:1) | body, and the full-bleed band |
| Structure | `#2B2F3A` Gotham slate (11.85:1) | numerals, rules, links |
| Signal | `#F2C230` signal yellow (1.49:1 on paper; 11.74:1 on ink) | the found defect, on dark only |
| Muted | `#57534A` (6.79:1) | captions |
| Display | Oswald 600 (OFL), condensed | titles |
| Reading | Source Serif 4 400 (OFL) | body |
| Numbers | IBM Plex Mono 500 (OFL) | every figure |

**Shape.** 0 radius, a 45 degree chamfer on the top-right corner of panels and figures, rules at 3 pt, ink bands full-bleed edge to edge.

**Motif.** A 12 mm ring, 2 pt stroke, with the section numeral inside it, in the outer margin of every section opener. On the cover the ring is 40 mm and empty.

**Cover.** A 60 mm ink band across the top carrying the title in Oswald reversed out; the finding in Source Serif 4 at 15 pt beneath it; the empty 40 mm ring at the right, half over the band, in signal yellow at 2 pt. The cover is mostly dark and the ring is the only light.

**Figure.** Findings by severity as a dot plot: dots in ink, the one open blocker in signal yellow with a 2 pt ring. Axes in `#57534A`, no grid, source line at 7.5 pt. The chart sits on newsprint, so signal yellow appears at full strength on exactly one mark.

**Table.** 3 pt rule above the header in ink, 0.5 pt hairlines, no fill; the blocker row's severity cell reversed out in ink, the word in paper, the mark in signal yellow. Zero radius.

**Where it goes cheap.** Any bat silhouette, a skyline, a comic burst, halftone dots, "POW", a dark theme on every page, the yellow used for anything but the one finding. The concept is *a light that finds one thing*, not a costume.

---

## 3. A material: board-formed concrete

**Source.** An infrastructure reliability review: load-bearing, exposed, cast once and difficult to change. Board-formed concrete shows its formwork: horizontal board lines, grey mass, a hard edge.

**Concept, in one line.** This review is board-formed concrete: heavy, exposed, and honest about the lines it was cast in.

**Why it earns its place.** A document an engineering team will keep and quote for a year; the material carries the argument that the structure is load-bearing.

| Element | Value | Job |
|---|---|---|
| Paper | `#F2F1EE` concrete grey-white | the page |
| Ink | `#1A1C1E` (15.13:1) | body, primary series |
| Structure | `#4A5158` formwork grey (7.13:1) | numerals, rules, links |
| Signal | `#C2410C` rebar rust (4.58:1) | the one load that exceeds capacity |
| Source accent | `#A8A29A` aggregate (2.24:1, rules and fills only) | the motif |
| Muted | `#55585C` (6.33:1) | captions |
| Display | Archivo Black 900 (OFL) | titles |
| Reading | Archivo 400 (OFL) | body |
| Numbers | IBM Plex Mono 500 (OFL) | every figure |

**Shape.** 0 radius, 4 pt rules at section openers, 0.75 pt hairlines elsewhere, a 1 mm chamfer on panel corners: a cast edge, not a rounded one.

**Motif.** Three 0.5 pt horizontal lines, 1 mm apart, 110.7 mm wide, in aggregate grey, under the section numeral. The board lines of the formwork. Once per page.

**Cover.** Title in Archivo Black at 42 pt, tight tracking; a 4 pt rule under it; the finding at 64 pt mono; the three board lines at the foot, full measure. Nothing else, and a lot of grey.

**Figure.** A capacity chart: bars in formwork grey, the one bar over capacity in rebar rust, its value annotated above it. Gridlines horizontal only, at 0.5 pt in `#D6D4CF`. The board lines do not enter the figure; the palette does.

**Table.** Header rule 4 pt in ink, hairlines 0.75 pt, no fill, figures in mono. The material is why the table can be plain: weight comes from the rules, not from a fill.

**Where it goes cheap.** A photograph of a brutalist building, a concrete texture image, exposed-aggregate fills, a second rust accent, board lines on every block. The concept is *weight and honesty*, and weight is achieved with rules and space, not with texture.

---

## 4. An era: a 1970s technical manual

**Source.** A maintenance and operations manual: procedures, figure numbers, tolerances, a document that assumes it will be photocopied and filed. The 1970s manual is ruled, boxed, numbered and slightly yellow.

**Concept, in one line.** This manual is a 1970s service handbook: boxed, ruled, numbered, and built to be read with dirty hands.

**Why it earns its place.** An occasion: the handover of an operational system, read for years by people who were not in the room.

| Element | Value | Job |
|---|---|---|
| Paper | `#F4EFE2` aged stock | the page |
| Ink | `#23201B` (14.14:1) | body, primary series |
| Structure | `#17434B` petrol (9.42:1) | numerals, rules, boxed labels |
| Signal | `#A34E12` burnt orange, text safe (5.00:1; `#D2691E` at 3.16:1 is marks only) | the one warning |
| Source accent | `#8A9A5B` olive (2.67:1, fills only) | the motif |
| Muted | `#5A5449` (6.53:1) | captions |
| Display | Archivo 700 (OFL), tight tracking | titles, boxed labels |
| Reading | IBM Plex Sans 400 (OFL) | body |
| Numbers | IBM Plex Mono 500 (OFL) | every figure, every step number |

**Shape.** 0 radius, full 1 pt boxes around figures and warnings, **vertical rules inside tables** (banned as a default in `SKILL.md`, used here deliberately: this is the era's table), 2 pt rules above section titles.

**Motif.** A 1 pt boxed label in the top-right corner of every figure and every procedure, mono uppercase at 7.5 pt, reading `FIG. 3-2` or `STEP 4`. Once per page.

**Cover.** A 1 pt frame inset 12 mm from the trim; the title in Archivo 700 at 36 pt inside it; `ISSUE 2 · 1974`-style metadata in mono at 8 pt; the finding as one sentence at 12.5 pt. The frame is the concept's whole cover.

**Figure.** A tolerance chart: a line in petrol at 1 pt, a band between 0.75 pt rules in olive at 40% tint, the out-of-tolerance point marked in burnt orange with a boxed label `FIG. 4-1`.

**Table.** Vertical and horizontal rules at 0.5 pt, a boxed header row, figures right-aligned in mono, no fill. It looks like a specification table because it is one.

**Where it goes cheap.** A halftone photo of a machine, a "vintage" paper texture, faux typewriter body copy at 9 pt, stencil numerals, a coffee stain. The era is carried by the rules, the boxes and the numbering, not by an effect.

---

## 5. An object: a boarding pass

**Source.** A handover document for a system migration: it has a departure, a destination, a gate, and a tear-off stub of the things the next owner keeps.

**Concept, in one line.** This handover is a boarding pass: a grid of fields, one tear line, and a stub that stays with the traveller.

**Why it earns its place.** An occasion, and the stub is real: the handover genuinely has a part that stays behind.

| Element | Value | Job |
|---|---|---|
| Paper | `#FAFAF7` | the page |
| Ink | `#15181C` (17.03:1) | body, primary series |
| Structure | `#17324D` passport navy (12.55:1) | numerals, rules, field labels |
| Signal | `#B5482B` stamp red (5.11:1) | the one blocking risk |
| Source accent | `#D9D3C3` perforation (1.43:1, rules only) | the motif |
| Display | Archivo 600 (OFL) | titles and field labels |
| Reading | Source Serif 4 400 (OFL) | body |
| Numbers | IBM Plex Mono 500 (OFL) | every field value |

**Shape.** 0 radius, a field grid with 0.5 pt rules, one dashed 1 pt perforation, 8 mm field padding.

**Motif.** A dashed 1 pt perforation line, 110.7 mm wide, at the foot of every section opener, with the section's stub (one sentence) below it.

**Cover.** A field grid: origin, destination, date, owner, in Archivo uppercase labels at 8 pt and mono values at 12 pt; the title at 36 pt above it; one 1 pt rule. No plane, no sky.

**Figure.** A timeline of the migration as a field strip: stages as mono labels on a 0.5 pt rule, the cutover marked once in stamp red.

**Table.** Every table is a field grid: uppercase 8 pt labels, mono values, 0.5 pt rules, no fill, no bold except the value that changes hands.

**Where it goes cheap.** A barcode, an airline logo, a plane icon, a fake flight number, a perforation on every page, a blue-to-white gradient. The concept is *fields and a stub*, and it earns its place only because the handover really does have a stub.

---

## What the five have in common

- One metaphor, named in a sentence, taken from the content. The source may be an animal, a film, a material, an era or an object: what matters is the distance, not the category.
- Four elements at real values, one of them an accent used only as a mark or a fill.
- One motif, once per page.
- Every floor held: no type below the floor, no text under 4.5:1, the measure unchanged.
- No artwork borrowed from the source. The identity is derived, so the file is the owner's own.
- A reader who knows the source recognises the idea faster than the sentence that explains it.

A concept that cannot show all six is a theme, and a theme applied to a report is the template this skill exists to replace.
