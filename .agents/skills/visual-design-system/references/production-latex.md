# Production: LaTeX

Same system, different engine. The grid, the scale and the register come from the core; this file is how they land in a `.tex` file.

## Document class and geometry

    \documentclass[10.5pt,a4paper]{article}   % 10.5pt needs extsizes; otherwise 10pt or 11pt
    \usepackage[a4paper,top=22mm,bottom=22mm,inner=22mm,outer=20mm,
                includeheadfoot,headsep=4mm]{geometry}

The margins are the same numbers as `core-layout.md`; `inner` and `outer` mirror automatically for a two-sided document, which is what makes a printed report feel bound rather than stapled.

For a conference or journal, the template's geometry wins. Measure its live area and use the measure rule rather than copying this file.

## Fonts

    \usepackage{fontspec}          % with XeLaTeX or LuaLaTeX
    \setmainfont{SourceSerif4}[UprightFont=*-Regular, BoldFont=*-Semibold, ItalicFont=*-It]
    \setsansfont{Archivo}[UprightFont=*-Medium, BoldFont=*-SemiBold]
    \setmonofont{IBMPlexMono}[Scale=0.92]
    \newfontfamily\display{Newsreader}[UprightFont=*-Medium, BoldFont=*-SemiBold]

`Scale` on the mono face is what makes it sit optically with the serif. Without it, a 10.5 pt mono looks larger than a 10.5 pt serif and every table looks shouted.

`pdffonts` after the build: only the families you set, all embedded and subset. A `Type 3` or a bitmap font entry means something fell back.

## Micro-typography

    \usepackage{microtype}
    \raggedright                        % body: ragged right, not justified
    \hyphenpenalty=10000                % with ragged right, no hyphenation
    \clubpenalty=10000 \widowpenalty=10000
    \setlength{\parskip}{0pt}
    \usepackage{setspace}\setstretch{1.05}

If the course requires justified text, set a 65-70 character measure first, then `\usepackage[protrusion=true,expansion=true]{microtype}` and allow hyphenation. Justification below 70 characters shows rivers and stacked hyphens.

## Headings and section openers

    \usepackage{titlesec}
    \titleformat{\section}
      {\display\fontsize{20}{23}\selectfont}
      {\llap{\raisebox{4pt}{\display\fontsize{28}{28}\selectfont\color{structure}\thesection\hspace{2mm}}}}{0pt}{}
    \titlespacing*{\section}{0pt}{2\baselineskip}{\baselineskip}

The hanging numeral in the margin comes from `\llap`; do not fake it with a negative `\hspace`, which breaks on the following line. Each section on a new page: `\newcommand{\sectionbreak}{\clearpage}` with `titlesec`'s `\titleformat` hook.

## Running heads and folios

    \usepackage{fancyhdr}
    \pagestyle{fancy}
    \fancyhf{}
    \fancyhead[RO,LE]{\sffamily\fontsize{7.5}{9}\selectfont\textls[60]{\MakeUppercase{\rightmark}}}
    \fancyfoot[RO,LE]{\sffamily\fontsize{7.5}{9}\selectfont\thepage}
    \renewcommand{\headrulewidth}{0pt}
    \fancypagestyle{plain}{\fancyhf{}\renewcommand{\headrulewidth}{0pt}}

## Tables and numbers

    \usepackage{booktabs,siunitx,tabularx}
    \begin{tabularx}{\linewidth}{@{}X S[table-format=3.4] S[table-format=3.4]@{}}
      \toprule
      Model & {PR-AUC} & {F1} \\
      \midrule
      Logistic & 0.6534 & 0.5356 \\
      \bottomrule
    \end{tabularx}

`booktabs` gives the 0.75 pt header rule and the hairlines; never `\hline`, never vertical rules (unless a concept deliberately uses them, as the 1970s manual example does). `siunitx` aligns on the decimal point, which is what makes a column of figures read as one system.

## Mathematics

    \usepackage{amsmath}
    \begin{equation}\label{eq:psi}
      \mathrm{PSI} = \sum_{b} \left(p_b^{\mathrm{act}} - p_b^{\mathrm{exp}}\right)\ln\frac{p_b^{\mathrm{act}}}{p_b^{\mathrm{exp}}}
    \end{equation}

Referenced as `equation~\eqref{eq:psi}`. Units through `siunitx` (`\SI{5}{\second}`), not typed. No `$$ ... $$`; no `\text` for variables.

## Figures

    \usepackage{graphicx}
    \includegraphics[width=\linewidth]{figures/uptime.pdf}

- **No `\resizebox` and no `\scalebox` on a figure.** Both scale the type inside it, which is the defect this skill exists to prevent. Draw at the final width instead (`figures.md`).
- `width=\linewidth` is correct only when the figure was drawn at that width. Otherwise pass the exact width in mm.
- Vector PDF or SVG (`\usepackage{svg}`), never a PNG of a chart.
- Captions: `\usepackage[font={small,sf},labelfont={sf,bf},justification=raggedright,singlelinecheck=false]{caption}`, with the caption text saying what to look at.

## Links, metadata, bookmarks

    \usepackage[hidelinks,bookmarksnumbered]{hyperref}
    \hypersetup{pdftitle={...},pdfauthor={...},pdfsubject={...},pdfkeywords={...}}

`hidelinks` because a coloured link in a printed report is noise; the structure accent on a link is for screens. Bookmarks come free and are worth having.

## Build

    latexmk -xelatex -interaction=nonstopmode report.tex

Two passes minimum for references, contents and `string-set` equivalents. Then `audit_pdf.py report.pdf` and `pdffonts report.pdf`, then look at every page.

## The five LaTeX-specific ways a document looks undesigned

1. `\hline` and vertical rules in every table.
2. `\resizebox` on a figure, or a figure drawn at 14 in wide and squeezed to `\linewidth`.
3. `\section` with no space above it, so headings touch the text.
4. The default Computer Modern in a document that should have a chosen face.
5. Justified text at a 110 mm measure with hyphenation on, which produces stacked hyphens down the right edge.
