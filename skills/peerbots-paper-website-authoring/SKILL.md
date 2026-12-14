---
name: peerbots-paper-website-authoring
description: Turn an accepted academic paper PDF (or LaTeX/manuscript files) into a high-caliber interactive Peerbots paper website using PEERbots/paper-website-template, @peerbots/core/papers, and @peerbots/core/charts, while proactively requesting high-resolution assets, raw chart/table data, org logos, and media links from the user. Use whenever a user provides a paper PDF, manuscript, or study results and asks to build or update a Peerbots paper website.
---

# Peerbots Paper Website Authoring

Convert an accepted academic paper PDF (or manuscript + analysis repo) into a Nerfies/Distill-caliber interactive companion website built on [`PEERbots/paper-website-template`](https://github.com/PEERbots/paper-website-template), `@peerbots/core/papers`, and `@peerbots/core/charts`.

## When to Use

- The user provides a paper PDF, Overleaf/LaTeX bundle, or accepted manuscript and wants a companion website
- The user wants to convert static paper figures/tables (especially Likert scales, confidence intervals, heatmaps, scatter plots, or box plots) into interactive `@peerbots/core/charts` visualizations
- The user wants to audit or upgrade an existing Peerbots paper website for visual clarity, data-vis best practices, or missing conference assets

## Core Principles

1. **Copy paper content verbatim — never paraphrase or invent summaries.**
   - Copy the **Title, Abstract, Keywords, Table cells and captions, Figure captions and labels, Acknowledgments, and Participant Quotes** *verbatim* from the paper PDF/manuscript.
   - **Do not** add paraphrased `e.g.` examples inside table/figure inspectors, **do not** invent a `TL;DR` box in `PaperAbstract` unless the user explicitly asks for one, and **do not** rewrite or editorialize the abstract or acknowledgments.
   - If extracting from a preprint or draft PDF rather than the final publisher camera-ready PDF, explicitly flag metadata that may have changed (author order, affiliations, page numbers, acknowledgments) and verify against the published DOI / `peerbots.org` record.
2. **Protect participant anonymity in qualitative studies.**
   - When presenting verbatim participant quotes on a public paper website, avoid pairing quotes with participant IDs (`P01`–`P12`) alongside job titles/experience tables if doing so could risk jigsaw re-identification in a small domain. Prefer de-identified **quote clouds grouped by theme/layer** unless the authors explicitly request participant attribution.
3. **Never fabricate final numbers.** If raw data for a figure or table is not present in the PDF or an attached repo, either ask the user for the CSV/JSON export first or wire a visibly flagged preview dataset (`isPlaceholderData: true`) with a 1-file swap contract so real numbers drop straight in.
4. **Never embed blurry PDF screenshots or placeholder SVGs when a real asset exists.** Always use actual official logos (from `peerbots.org`, `nsf.gov`, university brand assets, or user-supplied SVGs/PNGs) and ask the user for original high-resolution figures, raw table CSVs, and full-res poster PDFs.
5. **Keep interactive overlays unobstructed.** When adding interactive hover/click inspectors for diagrams or figures, place them in a dedicated non-overlapping side panel (or below on mobile) so popovers never cover the diagram or its labels.
6. **Keep `peerbots.org` isolated.** Every paper lives in its own standalone Vite + React + Tailwind v4 + MDX repository (instantiated from `PEERbots/paper-website-template`) and is linked via a publication card from `peerbots.org/research/publications` once public.
7. **Follow Peerbots Data Visualization Best Practices** (`@peerbots/core` `DataVisualizationGuide.mdx` — Tufte, Cairo, Chalabi, Robbins & Heiberger):
   - **Ordinal Likert data → `DivergingLikertChart`** (100% normalized default, `% Share vs. Counts` toggle, `Split vs. Separate Neutral` toggle, row sorting). Never summarize ordinal Likert ratings by means alone.
   - **Baseline-relative shifts / CIs → `EffectIntervalChart`** (never bar-plus-error-bar "dynamite" plots). Include `n` and optional nested inner CIs when available.
   - **Two-way categorical frequency / suitability → `MatrixHeatmap`** (lock `domain` across side-by-side studies, enable `Show values` toggle, sync hover crosshairs).
   - **Continuous correlation / agreement → `ScatterPlot`** (`showIdentityLine` for `y = x`, `showTrendLine` for OLS + 95% CI ribbon, `zoomDomain` for dense clusters).
   - **Continuous distributions → `BoxPlot`** (jittered raw points auto-shown for `n <= 100`).
   - **Rectangular marks (`0px` radius):** All bars, columns, IQR boxes, and heatmap cells remain strictly rectangular.

## End-to-End Workflow

### Step 1 — Parse & Inventory the Paper PDF
Inspect every page of the provided PDF (or LaTeX/analysis repo) and extract **verbatim**:
- **Bibliographic metadata:** Exact title, venue/year/pages/DOI, full author list (verified against camera-ready/publisher record, LinkedIn or personal URLs, affiliation indices, equal-contribution `†`, corresponding `*`), institutional affiliations, keywords, and BibTeX.
- **Verbatim prose & quotes:** Exact Abstract, Keywords, major section structure, verbatim Table cells & captions, verbatim Figure captions & labels, verbatim participant quotes (for qualitative studies), and verbatim Acknowledgments (including grant numbers and funding agencies such as NSF).
- **Visual & quantitative inventory:** List every Figure and Table in the PDF, classifying each as:
  - **Convert to interactive chart** (Likert → `DivergingLikertChart`, CI/forest → `EffectIntervalChart`, matrix → `MatrixHeatmap`, correlation → `ScatterPlot`, distribution → `BoxPlot`, time series → `LineGraph`)
  - **Custom interactive explorer** (e.g., stimulus/condition picker, or interactive framework diagram paired with a non-overlapping verbatim Table inspector)
  - **Qualitative quote cloud** (de-identified verbatim quotes grouped by theme/layer)
  - **High-resolution static visual** (architecture diagram, hardware photo, study setup, teaser figure)

### Step 2 — Ask the User for Missing / Higher-Resolution Assets (Structured Asset Request)
Before finalizing any low-res extraction or placeholder data, present a **single concise, grouped asset checklist** asking the user for what's missing or low-resolution:

1. **Raw Data for Interactive Charts & Tables**
   - Original CSV/JSON or Python/R analysis export behind each quantitative figure/table (specify exact columns needed, e.g., per-condition 1–5 Likert counts, mean Δ + 95% CI, matrix shares, sample sizes `N`).
   - Confirm whether participant quotes should be de-identified (default: de-identified verbatim quotes only, no PII).
2. **High-Resolution Images & Vector Graphics**
   - Original SVG/PNG files for any rasterized PDF figures, teaser graphics, robot/stimulus thumbnails, or architecture diagrams (avoid low-DPI PDF crops).
   - **Official Organization & Funding Logos** (crisp SVG or transparent PNG — never use fabricated placeholder SVGs):
     - Institutional logos for `PaperHeader` `affiliations`
     - Funder/sponsor logos for `PaperAcknowledgments` (e.g., current official NSF logo from `nsf.gov`, Peerbots, partner foundations)
3. **Conference Media & Resource Links**
   - Paper PDF / ACM DL / arXiv URL, Code repo URL, Dataset URL, Author LinkedIn/profile URLs
   - **Talk Video** (YouTube, Vimeo, or MP4 + WebVTT captions) → `PaperVideo`
   - **Conference Poster** (high-res PNG/JPG preview + PDF download) → `PaperPoster`
   - **Presentation Slides** (Google Slides share link or PDF) → `PaperSlides`
4. **Hosting & Repo Target**
   - Confirm target repo name (e.g., `PEERbots/paper-<slug>`), public vs. private status, and whether to deploy via GitHub Pages (public default) or Firebase/Cloudflare (private/pre-publication).

*(Proceed immediately with scaffolding the full site using typed placeholder data if the user wants to preview structure before sending assets, clearly marking placeholder data with a visible banner.)*

### Step 3 — Scaffold & Author the Paper Website
1. Start from `PEERbots/paper-website-template` (Vite + React 19 + Tailwind v4 + `@mdx-js/rollup`).
2. Populate `src/paper.config.ts` and Google Scholar `citation_*` + OpenGraph tags in `index.html`.
   - Keep `PaperHeader` clean and Nerfies-inspired: **no long abstract/subtitle under the title**—let the title flow straight into Authors (with LinkedIn/profile links) → Affiliations + Official Org Logos → Footnotes → Action Pills.
   - Keep the footer minimal (e.g. `© <Year> Peerbots Research` — no `"Built with @peerbots/core/..."` promotional text).
   - Set `backLink` to `{ label: "All Peerbots Publications", href: "https://peerbots.org/research/publications" }`.
3. Author `src/content/paper.mdx` using `@peerbots/core/papers` components in a natural narrative cadence (mixing readable prose sections between visual elements):
   - `<PaperTeaser>` (optional hero visual right below `PaperHeader`)
   - `<PaperAbstract keywords={[...]}>` with the **verbatim** paper abstract (omit `tldr` unless the user explicitly requests one)
   - Narrative prose sections interspersed with `<FigureCard>` wrapping `@peerbots/core/charts` or custom interactive explorers (with non-overlapping side panels displaying verbatim table data)
   - De-identified verbatim quote clouds grouped by category/layer for qualitative interview papers
   - Full-row stacked embeds when provided: `<PaperVideo>`, `<PaperPoster>`, `<PaperSlides>`
   - `<PaperAcknowledgments grants={[...]} sponsors={[...]}>` with the **verbatim** acknowledgments text and official sponsor logos
   - `<BibTeXCitation>`
4. Wire linked cross-figure highlighting via React context whenever multiple figures share the same experimental conditions or stimuli.

### Step 4 — Verify Quality & Accessibility
- Run `npm run typecheck && npm run build` (test both `VITE_BASE_PATH=/` and `VITE_BASE_PATH=/<repo>/`).
- Verify every chart has descriptive `alt` text, explicit sample sizes (`N`), scale anchors, and rectangular data marks (`0px` corner radius).
- Verify verbatim accuracy of Abstract, Table cells/captions, Figure captions, Quotes, and Acknowledgments against the source PDF.
- Verify mobile (~360px) and desktop layouts, sticky TOC anchor IDs, non-overlapping inspectors/popovers, and keyboard navigation.
- Never commit raw participant PII or unvetted free-text responses.
