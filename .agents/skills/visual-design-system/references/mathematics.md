# Mathematics

Maths set as prose or as a code span is the fastest way to make a technical document look unfinished. One rule decides the form:

**An expression with more than one operator, or with a subscript or superscript, is a numbered display equation.** Everything else stays in the sentence.

    inline ok:   a threshold of 0.2983
    inline ok:   the mean of PageValues
    display:     PSI = the sum over bins of (actual% - expected%) times ln(actual% / expected%)

## Setting a display equation

- Centred on the text measure, not on the live area: the same 110.7 mm the body uses.
- At body size, 10.5 pt. An equation set larger than the body is a poster.
- Numbered in the margin column, 8 pt mono, on the equation's baseline: (1), (2), (3). One series per document, or per chapter with the chapter number prefixed.
- One baseline step above and below, snapped to the grid.
- Referenced in the text as "equation (2)", never "the equation above".
- Variables italic, operators and digits upright, units upright with a thin space before them, a real multiplication sign rather than an asterisk, a real minus sign (U+2212) rather than a hyphen.
- A multi-line derivation aligns on the relation: `aligned` in LaTeX, a table of aligned rows in HTML.

## Where it goes wrong

| Defect | Fix |
|---|---|
| The formula as an inline code span | a display equation with a number |
| An image of an equation | MathML or LaTeX: an image has no text layer, no search and no screen reader |
| An asterisk for multiplication | the multiplication sign, or a thin space in 2x notation |
| A hyphen as a minus | U+2212 |
| Units inside the number | a non-breaking space between number and unit |
| Numbers in a table in a text face | the mono face with tabular figures, so the equation and its table read as one system |
| A symbol used before it is defined | define at first use, or a symbol table in the margin column |
| An equation with no unit and no scale | state the unit in the sentence that introduces it |

## In the two pipelines

- **LaTeX:** `\begin{equation} ... \end{equation}` with `amsmath`; `\label` and `\eqref`. Units via `siunitx` so they are upright and spaced. Do not use `$$ ... $$`.
- **HTML and WeasyPrint:** render MathML to SVG at body size, or build the SVG from the same expression source. WeasyPrint does not lay out MathML, so render it in the build and place the SVG at the body size; never an inline `<img>` at a size you did not set.

## Check

- Every equation has a number, and every number is referenced or the equation is deleted.
- At 200% zoom: subscripts still legible, the fraction bar still centred, the operator spacing even.
- The smallest glyph in a subscript is not below 7 pt at print size.
