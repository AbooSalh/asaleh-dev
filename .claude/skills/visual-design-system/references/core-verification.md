# Core: proving a design claim

A design claim is true when the rendered artifact shows it. The stylesheet, the figsize, the font list in the build script, a green build and your own intention are not evidence. Every claim in the final report names the command or the page that showed it.

## The claim ledger

Before reporting, write one line per claim:

    claim                                  check                                  result
    body prints at 10.5 pt                 audit_pdf.py, min span size            10.5 pt, page 3-14
    measure is 62 characters               audit_pdf.py, median line length       61 chars
    three families only                    pdffonts                                Archivo, Newsreader, IBM Plex Mono
    no fallback font                       pdffonts                                no DejaVu, no Liberation
    figure labels print at 7.2 pt          audit_pdf.py, spans below 8 pt         7.2 pt on p.7
    chart is vector                        audit_pdf.py, raster images            0 images in the figure band
    the accent is the one intended         pixel sample of the rendered page      #0F5B4E

A claim with no line in the ledger does not go in the report.

## PDF

    python .claude/skills/visual-design-system/scripts/audit_pdf.py FILE.pdf
    pdffonts FILE.pdf

`audit_pdf.py` reports the page size, the fonts with their embedding, the smallest text size with its page and words, the scale levels in use, the median characters per line of the body size, the effective resolution of every raster image, and the fill colours by area. It exits 1 when text is below the floor or an image is below the resolution floor.

Then render and look. Every page, at its real width:

    python -c "import pymupdf,sys; d=pymupdf.open(sys.argv[1]); [p.get_pixmap(dpi=120).save(f'/tmp/p{i+1:02d}.png') for i,p in enumerate(d)]" FILE.pdf

Look at each page. Looking at 12 pages of a 14-page report and generalising is how a broken page ships. Name what you saw: "p.9: the second table's header repeats on p.10 without a rule above it".

## HTML and web

    # screenshot at the three widths that matter, device pixel ratio 2
    # 320, 768, 1440 - or the widths the product's own breakpoints name

Read the image, not the DOM. Then check the computed values that a screenshot cannot show (tap target size, focus ring, contrast against a gradient) with the browser's own inspector output, and say that is what you did.

## Deck

    soffice --headless --convert-to pdf deck.pptx
    python .claude/skills/visual-design-system/scripts/audit_pdf.py deck.pdf --min-pt 18

The 18 pt floor applies to the whole slide, source lines included. If LibreOffice is not installed, export from the application and audit the PDF; do not audit the .pptx and call it rendered.

A deck's fit is judged on the exported pages: one claim per page, under 40 words, one visual.

## Figures

- Vector output for anything with text: `savefig("f.pdf")` or `.svg`. A PNG of a chart is a defect unless the target refuses vector.
- Never `bbox_inches="tight"` with a fixed figsize: it changes the final width, so the figure no longer prints at the size you designed.
- Effective resolution of a raster figure: pixels / (printed width in inches). 300 dpi minimum at final size. `audit_pdf.py` computes it from the embedded image and its placement.
- Minimum printed type inside the figure: 7 pt, measured from the PDF text layer, not read off the `fontsize` argument.

## Image, graphic, thumbnail

    python -c "from PIL import Image; im=Image.open('x.png'); print(im.size)"

Then scale it to the size it will be seen at (320 px wide for a feed thumbnail) and look at that, not at the full-size file.

## Colour and contrast

- Sample the pixel, do not trust the hex in the source: a tint over a warm paper is not the tint you typed.
- Contrast: the function in `core-colour.md` on the two sampled values.
- Greyscale: desaturate the render and look again. Two things that differ only by hue are one thing to a reader in sunlight.

## What does not count as evidence

| Not evidence | Why |
|---|---|
| The CSS or the build script says `10.5pt` | The renderer may substitute, round or inherit |
| The font is installed | The PDF embeds whatever it resolved; `pdffonts` is the answer |
| The build exited 0 | WeasyPrint logs unsupported properties and missing images as warnings and still writes a PDF. Read the log |
| The figure was saved at 300 dpi | The dpi of the file says nothing about its printed size |
| A screenshot at 25% zoom | You cannot see a 4 pt label at 25% |
| "It looks fine" without a page number | An impression is not a measurement |
| A previous version passed | The next build can lose a font, a rule or a page break |
