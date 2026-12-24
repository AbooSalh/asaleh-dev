#!/usr/bin/env python3
"""Measure a rendered PDF the way the design review does.

Usage:
  python audit_pdf.py FILE.pdf [FILE.pdf ...] [--min-pt 7.0] [--min-dpi 300] [--json]

Reports, per file:
  - page count and page size in mm (mixed sizes are flagged)
  - every font used, and whether it is embedded
  - the smallest text size, with page and words, and every span below the floor
  - the scale levels in use (sizes by character count)
  - the median characters per line at the body size (the measure check)
  - the effective resolution of every raster image at its printed size
  - fill colours by area, as hex

Exit code 1 when text is below --min-pt or a raster image is below --min-dpi.
Requires PyMuPDF:  python -m pip install pymupdf
"""
import json
import statistics
import sys

try:
    import pymupdf
except ImportError:  # older releases expose the same API as fitz
    try:
        import fitz as pymupdf
    except ImportError:
        sys.exit("audit_pdf: PyMuPDF is not installed (python -m pip install pymupdf)")


def parse(argv):
    opts = {"min_pt": 7.0, "min_dpi": 300.0, "json": False, "files": []}
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--min-pt":
            opts["min_pt"] = float(argv[i + 1]); i += 2
        elif a == "--min-dpi":
            opts["min_dpi"] = float(argv[i + 1]); i += 2
        elif a == "--json":
            opts["json"] = True; i += 1
        elif a in ("-h", "--help"):
            print(__doc__); raise SystemExit(0)
        else:
            opts["files"].append(a); i += 1
    if not opts["files"]:
        print(__doc__); raise SystemExit(2)
    return opts


def hexcol(c):
    if not c:
        return None
    if isinstance(c, (list, tuple)):
        if len(c) == 1:
            g = round(max(0.0, min(1.0, c[0])) * 255)
            return "#%02X%02X%02X" % (g, g, g)
        if len(c) == 3:
            return "#%02X%02X%02X" % tuple(round(max(0.0, min(1.0, v)) * 255) for v in c)
        if len(c) == 4:
            return "#%02X%02X%02X" % tuple(round(max(0.0, min(1.0, v)) * 255) for v in c[:3])
    return None


def audit(path, min_pt, min_dpi):
    out = {"file": path, "pages": 0, "page_sizes_mm": [], "fonts": [], "min_span_pt": None,
           "min_span_where": None, "below_floor": [], "scale_levels": [],
           "median_chars_per_line": None, "body_size_pt": None,
           "raster_images": [], "fill_colours": [], "problems": []}
    try:
        doc = pymupdf.open(path)
    except Exception as e:  # noqa: BLE001
        out["problems"].append(f"cannot open: {e}")
        return out

    out["pages"] = doc.page_count
    sizes = {}
    fonts = {}
    spans = []          # (size, text, page, font)
    lines_at_body = []
    images = []
    fills = {}

    for pno in range(doc.page_count):
        page = doc[pno]
        w, h = page.rect.width, page.rect.height
        key = "%.1f x %.1f mm" % (w / 72 * 25.4, h / 72 * 25.4)
        sizes[key] = sizes.get(key, 0) + 1

        try:
            for f in doc.get_page_fonts(pno, full=True):
                base, ext = f[3], f[1]
                fonts.setdefault(base, set()).add(ext)
        except Exception:  # noqa: BLE001
            pass

        try:
            d = page.get_text("dict")
        except Exception:  # noqa: BLE001
            d = {"blocks": []}
        for b in d.get("blocks", []):
            if b.get("type") != 0:
                continue
            for ln in b.get("lines", []):
                for sp in ln.get("spans", []):
                    txt = sp.get("text", "")
                    if not txt.strip():
                        continue
                    spans.append((round(float(sp.get("size", 0)), 2), txt.strip(), pno + 1, sp.get("font", "")))

        try:
            for info in page.get_image_info(xrefs=True):
                xref = info.get("xref", 0)
                bbox = info.get("bbox") or (0, 0, 0, 0)
                wpt = bbox[2] - bbox[0]
                hpt = bbox[3] - bbox[1]
                px = info.get("width"), info.get("height")
                if xref:
                    try:
                        ex = doc.extract_image(xref)
                        px = (ex.get("width", px[0]), ex.get("height", px[1]))
                    except Exception:  # noqa: BLE001
                        pass
                if not wpt or not hpt or not px[0]:
                    continue
                dpi = px[0] / (wpt / 72.0)
                images.append({"page": pno + 1, "px": [px[0], px[1]],
                               "printed_mm": [round(wpt / 72 * 25.4, 1), round(hpt / 72 * 25.4, 1)],
                               "dpi": round(dpi)})
        except Exception:  # noqa: BLE001
            pass

        try:
            for dr in page.get_drawings():
                f = dr.get("fill")
                if not f:
                    continue
                r = dr.get("rect")
                area = (r.width * r.height) if r else 0
                h = hexcol(f)
                if h:
                    fills[h] = fills.get(h, 0.0) + area
        except Exception:  # noqa: BLE001
            pass

    out["page_sizes_mm"] = [f"{k} ({v} pages)" for k, v in sizes.items()]
    if len(sizes) > 1:
        out["problems"].append("mixed page sizes: " + ", ".join(out["page_sizes_mm"]))

    out["fonts"] = [{"font": k, "embedded": "yes" if all(e not in ("n/a", "", None) for e in v) else "NO"}
                    for k, v in sorted(fonts.items())]
    for f in out["fonts"]:
        if f["embedded"] == "NO":
            out["problems"].append(f"font not embedded: {f['font']}")

    if spans:
        spans.sort(key=lambda s: s[0])
        out["min_span_pt"] = spans[0][0]
        out["min_span_where"] = {"page": spans[0][2], "text": spans[0][1][:60], "font": spans[0][3]}
        for size, txt, pno, font in spans:
            if size < min_pt - 1e-6:
                out["below_floor"].append({"page": pno, "pt": size, "text": txt[:70], "font": font})

        by_size = {}
        for size, txt, pno, font in spans:
            e = by_size.setdefault(size, {"chars": 0, "spans": 0})
            e["chars"] += len(txt)
            e["spans"] += 1
        levels = sorted(by_size.items(), key=lambda kv: -kv[1]["chars"])
        out["scale_levels"] = [{"pt": k, "chars": v["chars"], "spans": v["spans"]} for k, v in levels[:10]]

        body = levels[0][0]
        out["body_size_pt"] = body
        try:
            for pno in range(doc.page_count):
                for b in doc[pno].get_text("dict").get("blocks", []):
                    if b.get("type") != 0:
                        continue
                    for ln in b.get("lines", []):
                        n = sum(len(s.get("text", "")) for s in ln.get("spans", [])
                                if abs(float(s.get("size", 0)) - body) < 0.05)
                        if n >= 25:
                            lines_at_body.append(n)
        except Exception:  # noqa: BLE001
            pass
        if lines_at_body:
            out["median_chars_per_line"] = int(statistics.median(lines_at_body))

    out["raster_images"] = images
    for im in images:
        if im["dpi"] < min_dpi:
            out["problems"].append(f"page {im['page']}: raster image at {im['dpi']} dpi "
                                   f"({im['printed_mm'][0]} mm wide), below {int(min_dpi)}")
    out["fill_colours"] = [{"hex": k, "area_pt2": round(v, 1)}
                           for k, v in sorted(fills.items(), key=lambda kv: -kv[1])[:8]]

    if out["below_floor"]:
        out["problems"].append(f"{len(out['below_floor'])} span(s) below {min_pt} pt")
    doc.close()
    return out


def report(r, min_pt, min_dpi):
    print("=" * 70)
    print(f"file: {r['file']}")
    print(f"pages: {r['pages']}   sizes: {', '.join(r['page_sizes_mm']) or 'unknown'}")
    print("fonts: " + ", ".join(f"{f['font']}{'' if f['embedded'] == 'yes' else ' (NOT EMBEDDED)'}"
                                for f in r["fonts"]))
    if r["min_span_pt"] is not None:
        w = r["min_span_where"]
        print(f"smallest text: {r['min_span_pt']} pt  p.{w['page']}  {w['font']}  \"{w['text']}\"")
    if r["body_size_pt"] is not None:
        print(f"body size: {r['body_size_pt']} pt   median characters per line: {r['median_chars_per_line']}")
    print("scale levels (pt: chars): " + ", ".join(f"{l['pt']}:{l['chars']}" for l in r["scale_levels"]))
    if r["below_floor"]:
        print(f"below {min_pt} pt:")
        for b in r["below_floor"][:25]:
            print(f"  p.{b['page']:>3}  {b['pt']:>5} pt  {b['text']!r}")
        if len(r["below_floor"]) > 25:
            print(f"  ... {len(r['below_floor']) - 25} more")
    if r["raster_images"]:
        print("raster images:")
        for im in r["raster_images"]:
            flag = "" if im["dpi"] >= min_dpi else "  <-- below floor"
            print(f"  p.{im['page']:>3}  {im['px'][0]}x{im['px'][1]} px at {im['printed_mm'][0]} mm "
                  f"= {im['dpi']} dpi{flag}")
    else:
        print("raster images: none")
    if r["fill_colours"]:
        print("fill colours by area: " + ", ".join(f"{c['hex']} ({c['area_pt2']})" for c in r["fill_colours"]))
    if r["problems"]:
        print("PROBLEMS:")
        for p in r["problems"]:
            print(f"  - {p}")
    else:
        print("no problems at these thresholds")


def main():
    opts = parse(sys.argv[1:])
    results = [audit(f, opts["min_pt"], opts["min_dpi"]) for f in opts["files"]]
    if opts["json"]:
        print(json.dumps(results, indent=2))
    else:
        for r in results:
            report(r, opts["min_pt"], opts["min_dpi"])
    bad = any(r["below_floor"] or any("raster image" in p for p in r["problems"]) for r in results)
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
