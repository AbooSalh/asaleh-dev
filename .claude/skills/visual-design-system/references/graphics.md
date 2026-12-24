# Graphics: channel posts, thumbnails, stories, video graphics

A graphic is read at a size you do not control. Every rule here exists because the file will be seen at a quarter of the size you made it.

## Canvases

| Placement | Pixels | Notes |
|---|---|---|
| Feed, portrait | 1080 x 1350 (4:5) | the default for a feed image; the most vertical space a feed gives you |
| Feed, square | 1080 x 1080 | safe everywhere, less room |
| Story / reel / short | 1080 x 1920 (9:16) | UI chrome eats the top 250 px and the bottom 250 px |
| Video, landscape | 1920 x 1080 | 16:9 |
| Thumbnail | 1280 x 720 | seen at 320 px wide or smaller |
| Link preview | 1200 x 630 | title and one line only |
| Slide cover for a talk | 1920 x 1080 | same rules as `slides.md` |

Artboard margins 64 px at 1080 wide, scaled proportionally at other sizes (`core-layout.md`). Keep text inside the central 80% of a story.

## Type floors

| Canvas | Smallest text | Practical |
|---|---|---|
| 1080 wide | 40 px | headline 90-140 px, secondary 48-60 px |
| 1280 x 720 thumbnail | 60 px | headline 100-160 px |
| 1920 x 1080 video | 44 px | lower third 54-64 px |
| 1200 x 630 preview | 32 px | title 56-72 px |

Two type sizes per graphic: one headline, one support. A third size is a third message.

## Limits

- **Words:** a thumbnail 4 or fewer; a feed post 12 or fewer; a story 10 or fewer; a link preview 8 or fewer plus a title. Above that it is a document, and the reader will not zoom.
- **One focal element.** A number, a face, a product or a shape. Two focal elements means the eye picks neither.
- **One accent colour**, from the same register as the rest of the work.
- **No more than two fonts**, and no font below the floor.
- **No literal character artwork and no trademarked asset** (`concepts.md`, §5). The identity is derived: palette, type, geometry, motif.

## Composition

- Text on a plain field, or on a deliberate scrim: a 60-70% ink panel behind the text, or a gradient only if it is invisible as a gradient.
- Never text over a busy photograph without a scrim; check by squinting at the thumbnail.
- Keep the safe area: 5% of the width from every edge at minimum, and 250 px top and bottom on a story.
- Leave one alignment: everything flush left, or centred, never both on one canvas.
- The brand mark, if any, is small and in one corner, the same corner every time.

## The thumbnail test

Export, scale to 320 px wide, and look at it. If the headline cannot be read in under a second, the graphic fails, whatever it looks like at 1080. This is the whole verification for this medium, and it takes ten seconds.

## Video graphics

- Lower third: 54-64 px type, a 60% ink bar, in the lower 15% but above the platform's bottom chrome, on screen for at least 3 seconds.
- Full-screen title cards: one line, 4 seconds minimum, the same type and accent as the rest.
- No motion that carries meaning without a static equivalent: a caption or a label.
- Captions burned in or provided, at 44 px minimum, with a 70% scrim.
- Check a frame grab at 320 px wide, not the timeline preview.

## Verification

1. Export at the canvas size, then scale to the size it will be seen and look at that.
2. Measure the smallest text in pixels with `PIL` or the editor's own readout, and compare to the floor.
3. Check the accent and the paper against the register with the contrast function in `core-colour.md`.
4. Count the words.
