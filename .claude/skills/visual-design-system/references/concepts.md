# The concept layer: an artifact with an identity

The core makes an artifact correct and quiet. The concept layer, when it is warranted, makes it one thing rather than a set of pages: it decides the cover, the openers, the figures, the diagrams and the icons, so a reader who sees any two pages knows they belong to the same document.

**The concept layer is an option, not the road.** The default for routine work is the core system with no concept at all: quiet, correct, fast to read. Using a concept everywhere makes it meaningless and makes every artifact slower to read than its purpose needs.

## 1. Is a concept worth it?

Two questions, in this order.

**First, what is the artifact read for?**

| Read for | Concept | Example |
|---|---|---|
| Reference: the reader looks something up and leaves | No | an API reference, a policy, a specification, meeting notes |
| Speed: the reader needs an answer or a decision now | No | a status update, an incident write-up, a review, a bug report |
| Compliance: the reader is checking that a rule was followed | No | a filing, an audit response, a rubric-checked form |
| Persuasion: the reader must be convinced | Maybe | a pitch, a proposal, a portfolio piece, a launch note |
| Identity: the artifact represents someone | Maybe | a personal site, a brand deliverable, a course submission marked beside thirty others |
| Occasion: the artifact marks a moment | Maybe | an annual report, a handover, a defence, a wedding programme |

**Then, does the artifact earn the cost?** A concept is earned when the artifact is:

- read by someone who did not ask for it, and who will judge it against others;
- the record of an occasion;
- long enough that a reader needs to feel where they are: eight pages or more, or a deck of fifteen or more;
- something the reader will keep.

A concept is not earned by a routine status update, a bug report, an incident write-up, a code review, a compliance or legal filing, a document whose reader is checking that a rule was followed, or anything read once and thrown away. There the core and nothing more.

**The test:** say the concept out loud in one sentence to the person receiving the artifact. If they would find it odd, it is the wrong concept or the wrong artifact. If you cannot say it in one sentence, it is not a concept yet.

An artifact with no concept is not a failure, and the review never penalises one for it. An artifact with a concept that does not fit is a defect, and the review says so.

## 2. Choosing the source

The source can be anything that sits close to the idea itself: an animal, an object, a material, an era, a place, a film, a machine, a piece of furniture, a piece of music. What matters is not the kind of thing but the distance: a source that describes the idea, rather than one that merely looks good next to it.

It has to come from three places at once, and be nameable in one line:

1. **The content.** What the work is actually about: a water utility, a fraud model, a school timetable, a security review.
2. **The audience.** What they will accept: a bank's risk committee and a design festival do not share a register.
3. **The occasion.** What the artifact is for: a defence, a launch, a pitch, a handover.

Write the choice as one line before designing anything:

    Concept: a yellow duck. A small, cheerful, waterproof thing that floats.
    Why: the report's finding is that the model stays upright when traffic floods. The duck is the metaphor for the result.

Two sources, one line, and the metaphor does work. "Modern and clean" is not a concept; it is the absence of one.

**The recognition test.** A reader who knows the source should understand the idea faster because of it. If the reader has to be told why the ducks are there, the source is decoration. If they get it before you explain, the source is doing the work.

Objects, materials, eras and characters all work because they arrive with a ready-made palette, geometry and behaviour. A duck is round, buoyant and yellow. A bat signal is a circle of light in a black sky. Board-formed concrete is grey, horizontal and heavy. A 1970s technical manual is ruled, boxed, numbered and slightly yellow. You borrow the structure, never the artwork.

## 3. Deriving it: exactly four elements

Extract four things and commit to them across every page or screen. Four, not seven: a concept with seven elements is a style.

| Element | What it fixes | Where it shows |
|---|---|---|
| **Palette** | paper, ink, one structure colour, one signal colour, one accent that belongs to the source | every page, every figure |
| **Type** | one display family with the source's temperament, one reading family, one mono | titles, body, all numbers |
| **Shape or geometry** | corner radius, rule weight, one recurring form (an arc, a chamfer, a circle, a board line, a boxed label) | panels, tables, figures, icons |
| **Motif** | one repeating mark, used once per page or screen | section openers, cover, figure corners, slide footer |

Rules for the four:

- **Real values only.** Hex codes and font names with licences, written at the top of the build file. "Warm yellow" is not a value.
- **One accent of the source, not five.** The core's structure and signal accents keep their jobs; the source adds one colour that belongs to the metaphor and is used for the motif only.
- **The floors do not move.** 7 pt in print, 18 pt on a slide, 4.5:1 contrast. A concept that needs 6 pt type to work is the wrong concept.
- **The motif is once per page.** Twice is decoration; five times is wallpaper.

## 4. Applying it

A concept is applied when all five of these are true:

1. The cover is unmistakably the concept, with one graphic that comes from the source and carries evidence, not ornament.
2. Section openers repeat the same four elements in the same positions: the numeral, the rule, the motif, the family.
3. Figures use the concept's palette and geometry: the same corner treatment, the same accent for the highlighted series, the same label family.
4. Diagrams use the concept's shape language: the same box radius or chamfer, the same arrow head, the same fill rules.
5. Icons, if any, are drawn in the concept's geometry at one stroke weight. No mixed icon sets, no emoji, no clip-art.

**Coherence test:** take two pages from anywhere in the artifact, put them side by side, and cover the text. They must look like the same document. If the only thing holding them together is the logo, the concept is not applied.

**Restraint test:** remove the motif from one page. If the page still reads as the same document, the motif is ornament and should go. If it collapses, the motif is carrying too much and the structure is too weak.

## 5. The limits that keep it from kitsch

| Limit | Check |
|---|---|
| One metaphor per artifact, never two | Name the metaphor. Any second metaphor on any page is a defect |
| Legibility first | Every floor holds: 7 pt, 18 pt, 4.5:1, measure 55-70. A concept that costs one of these loses |
| No literal character artwork, no trademarked assets | Nothing traced, pasted, downloaded or approximated. The identity is derived from palette, type, geometry and motif |
| No borrowed logo, wordmark, costume or typeface that belongs to the property | The source may be evoked in a sentence; the assets stay out |
| The concept survives being described in a sentence | Say it to the recipient. If it needs explaining, simplify it |
| The artifact still answers its question | The reader finds the number, the recommendation or the step in the time they have |
| One motif instance per page | Count them |
| The concept does not touch the numbers | Figures, tables and captions keep the core's rules; only the palette and geometry change |

The line between a concept and kitsch is not taste, it is count: one metaphor, one motif, one accent, one place per page. Kitsch is the same idea applied twice as often as it is needed.

## 6. Where this layer meets the stop-doing list

`SKILL.md` bans rounded pill badges, heavy bands, wavy rules, boxed labels and the like as *defaults*, because they are what a tool produces when nobody decided. A concept may use one of them deliberately, once, as its motif, and then it is a decision with a reason. State which element you are deliberately reusing and why, in the build file, or the ban stands.

## 7. The three tests the design reviewer applies

1. **Fit.** Does the form fit the purpose (`choosing-the-artifact.md`)? A concept never rescues the wrong artifact, and an artifact with no concept is never penalised for that.
2. **Coherence.** If a concept was chosen, are the four elements present and identical across every page or screen? Two pages, text covered, side by side.
3. **Legibility cost.** Does the concept cost anything the core protects: size, contrast, measure, the reader's ability to find the number? Any cost is a blocker, whatever the concept gains.
