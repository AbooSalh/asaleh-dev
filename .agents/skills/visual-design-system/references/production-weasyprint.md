# Production: HTML and CSS to PDF with WeasyPrint

One script builds the PDF. If the document can be produced by hand, the design is not reproducible and the next build will differ.

    docs/report/build_report.py  ->  docs/report/report.pdf

The script holds the register at the top (paper, ink, accents, families, the four grid numbers), builds the HTML from the data, and writes the PDF. Nothing in the PDF is typed twice.

## Page setup

    @page {
      size: A4;                     /* or "Letter", "13.333in 7.5in" for a slide */
      margin: 22mm 20mm 22mm 22mm;  /* head outer foot inner */
      @bottom-center { content: counter(page); }
    }
    @page :first { margin: 0; }     /* the cover is full bleed */
    @page :left  { margin-left: 20mm; margin-right: 22mm; }
    @page :right { margin-left: 22mm; margin-right: 20mm; }

Named pages for a landscape table or a full-width figure:

    @page landscape { size: A4 landscape; }
    .wide { page: landscape; }

Check the version before relying on a feature:

    weasyprint --version

Margin boxes, `string-set`, `target-counter` and footnotes have been in WeasyPrint for years; CSS grid is newer. If the lockfile's version predates a feature you need, use floats or flex, or raise the pin. Do not assume: run the version and read the changelog.

## Running heads and folios

    h2 { string-set: section content(text); }
    @page {
      @top-left  { content: string(section); font: 500 7.5pt "Archivo"; text-transform: uppercase; letter-spacing: .06em; }
      @bottom-right { content: counter(page); font: 500 7.5pt "Archivo"; }
    }

Outer margin only: use `:left` and `:right` to swap the boxes. No running head on `:first`, and none on a section's opening page (a class on that page's element, with `@page section-first { @top-left { content: none } }`).

## Fonts

Ship the files and load them by relative path, so CI and a laptop render identically:

    @font-face { font-family: "Newsreader"; src: url("fonts/Newsreader-Medium.woff2") format("woff2"); font-weight: 500; font-style: normal; font-display: block; }
    @font-face { font-family: "Source Serif 4"; src: url("fonts/SourceSerif4-Regular.woff2") format("woff2"); font-weight: 400; }

Declare every weight and style you use. A missing 600 file makes the renderer synthesise a bold, which shows at display sizes. After the build, `pdffonts report.pdf` must list only the families you declared: a DejaVu or Liberation entry means a glyph fell back and a character was not in the subset you shipped.

## Text

    body {
      font: 400 10.5pt/15.5pt "Source Serif 4", serif;
      color: #16181D;
      text-align: left;          /* never justify at this measure */
      hyphens: manual;           /* or auto with lang set, and only if justified */
      orphans: 3; widows: 3;
    }
    table, .num { font-family: "IBM Plex Mono"; font-variant-numeric: tabular-nums; }

## Figures and tables

    figure { break-inside: avoid; margin: 10.9mm 0 0; }   /* 2 baseline steps */
    figure img, figure svg { width: 110.7mm; display: block; }
    figcaption { font: 400 8pt/11pt "Archivo"; }
    table { break-inside: auto; }
    thead { display: table-header-group; }
    tr { break-inside: avoid; }

A figure that must float to the top of the next page rather than leave a hole: place it in the source where the break should fall, and check the rendered pages. A 40% white page is a placement bug.

## Maths

WeasyPrint does not lay out MathML. Render each equation to SVG in the build (a MathJax step, or a pre-rendered SVG per equation) and place it at body size, with the number in the margin column as text, not inside the image. An equation as a raster image has no text layer and cannot be searched.

## Metadata and variants

    <html lang="en"><head>
      <title>...</title>
      <meta name="author" content="...">
      <meta name="description" content="...">
    </head></html>

    weasyprint report.html report.pdf --pdf-variant=pdf/ua-1

PDF/UA needs a `title`, a `lang` and a sane heading order; it is worth having for anything an examiner reads on a phone. PDF/A-3u if the file must archive.

## Read the log

WeasyPrint logs unsupported CSS properties, missing images and missing fonts as warnings and still writes a PDF. A clean exit code proves nothing:

    weasyprint report.html report.pdf 2> build.log; grep -iE "warn|error|ignored" build.log

A build with warnings is a build with an unverified design.

## Image resolution

`write_pdf(..., dpi=150)` downscales every raster image to that resolution. It is a size optimisation, not a quality setting, and it will silently turn a 600 dpi figure into a 150 dpi one. Leave `dpi` unset unless you have measured the result, and prefer vector figures so the question does not arise.

## Build discipline

- The PDF is a build artifact: rebuild it, never patch it.
- The build reads the data and the register; it does not read a hand-edited HTML file.
- One command produces the deliverable, and that command is in the repo's README.
- After the build: `audit_pdf.py`, `pdffonts`, and a look at every page.
