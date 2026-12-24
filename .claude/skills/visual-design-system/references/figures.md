# Figures: charts, plots, dashboard panels

Charts carry more of a report's credibility than any other element, and they are where library defaults do the most damage. A figure is designed when its width, its type sizes and its colours were decided for the page it prints on.

## First: does the data want a figure at all?

| The question | Form | Not |
|---|---|---|
| How do these categories compare? | A sorted horizontal bar | a pie, a donut |
| How has it moved over time? | A line, one series highlighted | bars per month for five years |
| What is the spread, and are there outliers? | A strip or dot plot, or a box plot with the points shown | a bar of means |
| How do two measures relate? | A scatter, outliers labelled | a dual-axis line chart |
| What is the composition? | A stacked bar for two or three parts, or one number | a pie with six slices |
| What changed, and by how much? | A slope chart for before and after, a waterfall for a decomposition | a table of deltas |
| What is the ranking? | A sorted dot plot | a radar chart |
| Where is the concentration? | A heatmap with one sequential ramp | a rainbow heatmap |
| Exactly what are the values? | A table | any chart |
| Three values or fewer | A sentence, or a table | a chart |
| A process, a hierarchy, a decision | A diagram | a chart |

A chart that needs five colours is the wrong chart. A chart that needs a legend inside the plot has failed to label its series.

## The figure system

**Two widths, drawn at final size, at 100%.** In a document: the full measure (110.7 mm = 4.358 in) or the margin column (53.3 mm = 2.098 in). On a slide: the live width or half of it. Never draw at 14 x 5 in and scale to 45%; that is how labels print at 4 pt.

**Minimum printed type inside a figure: 7 pt. Minimum stroke: 0.75 pt.** These are the numbers the review measures, and they are the numbers that break when a figure is scaled.

    import matplotlib as mpl
    mpl.rcParams.update({
        "figure.figsize": (4.358, 2.6),      # the printed width in inches, at final size
        "savefig.bbox": None,                # never "tight": it changes the final width
        "savefig.pad_inches": 0.02,
        "font.family": "Archivo",            # the document's label family, shipped locally
        "font.size": 7.5,
        "axes.titlesize": 9,
        "axes.labelsize": 7.5,
        "xtick.labelsize": 7,
        "ytick.labelsize": 7,
        "axes.spines.top": False,
        "axes.spines.right": False,
        "axes.linewidth": 0.75,
        "xtick.major.width": 0.75, "ytick.major.width": 0.75,
        "xtick.major.size": 2, "ytick.major.size": 2,
        "axes.grid": False,
        "axes.prop_cycle": mpl.cycler(color=["#0F5B4E", "#B9B4A9"]),
        "pdf.fonttype": 42,                  # embed TrueType, keep the text layer
        "svg.fonttype": "none",              # keep text as text in SVG
        "axes.unicode_minus": True,
    })

`constrained_layout=True` is the safe way to fit labels; `bbox_inches="tight"` is not, because it changes the width the figure prints at.

**One accent per chart, plus grey.** The primary series in ink or the structure accent, context in data grey. A second accent means a second figure.

**Label the series directly.** At the end of each line, or beside each bar. No legend inside the plot; a legend outside it is still worse than a label on the series.

**The title is a sentence, and it sits above the figure in the document, not inside the plot.** "November converts best; May has the most traffic" tells the reader what to look at. The plot's own `title` stays empty.

**Every figure has a number in the margin column** (8 pt mono) and a source line (7.5 pt) naming the file or query the numbers came from.

## Axes

- Bars start at zero. Lines may crop, and say so by labelling the first tick.
- Three to five ticks. A tick every month is a wall; label quarters and mark the months that matter.
- Units in the axis label ("Revenue, EGP"), never repeated on every tick.
- One hairline grid at most, or none. Horizontal only.
- Sort categories by value, not alphabetically, unless the order is the meaning (months, stages).
- No dual axes. Two scales on one plot is two charts drawn on top of each other.
- Category labels longer than about 20 characters go horizontal bars, not rotated ticks.

## Annotation

- Annotate the point that carries the sentence: the peak, the drop, the release date. One annotation per chart.
- The annotation is text plus a 0.75 pt leader line, in the mono face at 7 pt, in ink, not in the accent colour.
- Put the value in the annotation when the reader would otherwise estimate it from the axis.

## Colour in figures

- Sequential data: one hue, light to dark, and nothing else in the figure.
- Two categories that must differ: the accent and the grey. Check by desaturating the render; if they become the same tone, add a label or a shape.
- Never red and green as the only difference between two series.
- A ramp with more than five steps is a heatmap's job, not a legend's.

## Verification

1. Export vector (`.pdf` or `.svg`) into the document. A PNG of a chart is a defect unless the target refuses vector.
2. `audit_pdf.py` on the built document: the smallest span inside the figure band, and the effective resolution of any raster image (300 dpi minimum at final size).
3. Look at the figure at its printed width, on screen at 100%, not zoomed out.
4. Read the title: does it state the finding? Read the source line: could someone re-run it?

## Table as a figure

When the exact values are the point, a table is the figure. Same rules as `documents.md`, plus: three to five rows, one accent marking the row that matters, and the unit in the header. A six-row table inside a report that is mostly prose is usually a chart nobody drew.

## Dashboard panels

A dashboard is a grid of figures that share one palette, one type scale and one axis style. Panels align to the same grid, the same plot area, the same tick count. The one number that matters is at display size; the rest are context and stay quiet. If every panel is equally loud, the dashboard has no answer.
