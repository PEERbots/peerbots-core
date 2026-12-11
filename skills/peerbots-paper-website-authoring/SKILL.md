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

1. **Never fabricate final numbers.** If raw data for a figure or table is not present in the PDF or an attached repo, either ask the user for the CSV/JSON export first or wire a visibly flagged preview dataset (`isPlaceholderData: true`) with a 1-file swap contract so real numbers drop straight in.
2. **Never embed blurry PDF screenshots when a better source exists.** Always ask the user for original high-resolution figures (SVG/PNG), raw table CSVs, organization/sponsor logos (SVG/PNG), and full-res poster PDFs.
3. **Keep `peerbots.org` isolated.** Every paper lives in its own standalone Vite + React + Tailwind v4 + MDX repository (instantiated from `PEERbots/paper-website-template`) and is linked via a publication card from `peerbots.org/research/publications` once public.
4. **Follow Peerbots Data Visualization Best Practices** (`@peerbots/core` `DataVisualizationGuide.mdx` — Tufte, Cairo, Chalabi, Robbins & Heiberger):
   - **Ordinal Likert data → `DivergingLikertChart`** (100% normalized default, `% Share vs. Counts` toggle, `Split vs. Separate Neutral` toggle, row sorting). Never summarize ordinal Likert ratings by means alone.
   - **Baseline-relative shifts / CIs → `EffectIntervalChart`** (never bar-plus-error-bar "dynamite" plots). Include `n` and optional nested inner CIs when available.
   - **Two-way categorical frequency / suitability → `MatrixHeatmap`** (lock `domain` across side-by-side studies, enable `Show values` toggle, sync hover crosshairs).
   - **Continuous correlation / agreement → `ScatterPlot`** (`showIdentityLine` for `y = x`, `showTrendLine` for OLS + 95% CI ribbon, `zoomDomain` for dense clusters).
   - **Continuous distributions → `BoxPlot`** (jittered raw points auto-shown for `n <= 100`).
   - **Rectangular marks (`0px` radius):** All bars, columns, IQR boxes, and heatmap cells remain strictly rectangular.

## End-to-End Workflow

### Step 1 — Parse & Inventory the Paper PDF
Inspect every page of the provided PDF (or LaTeX/analysis repo) and extract:
- **Bibliographic metadata:** Exact title, venue/year/acceptance status, full author list (order, URLs, affiliation indices, equal-contribution `†`, corresponding `*`), institutional affiliations, keywords, and BibTeX.
- **Structure & prose:** Abstract, 1-sentence TL;DR, major narrative sections, key findings, limitations, and Acknowledgments (including grant numbers and funding agencies such as NSF).
- **Visual & quantitative inventory:** List every Figure and Table in the PDF, classifying each as:
  - **Convert to interactive chart** (Likert → `DivergingLikertChart`, CI/forest → `EffectIntervalChart`, matrix → `MatrixHeatmap`, correlation → `ScatterPlot`, distribution → `BoxPlot`, time series → `LineGraph`)
  - **Custom interactive explorer** (e.g., stimulus/condition picker with linked cross-figure highlighting)
  - **High-resolution static visual** (architecture diagram, hardware photo, study setup, teaser figure)

### Step 2 — Ask the User for Missing / Higher-Resolution Assets (Structured Asset Request)
Before finalizing any low-res extraction or placeholder data, present a **single concise, grouped asset checklist** asking the user for what's missing or low-resolution:

1. **Raw Data for Interactive Charts & Tables**
   - Original CSV/JSON or Python/R analysis export behind each quantitative figure/table (specify exact columns needed, e.g., per-condition 1–5 Likert counts, mean Δ + 95% CI, matrix shares, sample sizes `N`).
   - Confirm whether raw participant free-text/PII should be excluded (default: aggregated stats + curated anonymized quotes only).
2. **High-Resolution Images & Vector Graphics**
   - Original SVG/PNG files for any rasterized PDF figures, teaser graphics, robot/stimulus thumbnails, or architecture diagrams (avoid low-DPI PDF crops).
   - **Organization & Funding Logos** (crisp SVG or transparent PNG):
     - Institutional logos for `PaperHeader` `affiliations`
     - Funder/sponsor logos for `PaperAcknowledgments` (e.g., NSF, partner foundations)
3. **Conference Media & Resource Links**
   - Paper PDF / arXiv URL, Code repo URL, Dataset URL
   - **Talk Video** (YouTube, Vimeo, or MP4 + WebVTT captions) → `PaperVideo`
   - **Conference Poster** (high-res PNG/JPG preview + PDF download) → `PaperPoster`
   - **Presentation Slides** (Google Slides share link or PDF) → `PaperSlides`
4. **Hosting & Repo Target**
   - Confirm target repo name (e.g., `PEERbots/paper-<slug>`), public vs. private status, and whether to deploy via GitHub Pages (public default) or Firebase/Cloudflare (private/pre-publication).

*(Proceed immediately with scaffolding the full site using typed placeholder data if the user wants to preview structure before sending assets, clearly marking placeholder data with a visible banner.)*

### Step 3 — Scaffold & Author the Paper Website
1. Start from `PEERbots/paper-website-template` (Vite + React 19 + Tailwind v4 + `@mdx-js/rollup`).
2. Populate `src/paper.config.ts` and Google Scholar `citation_*` + OpenGraph tags in `index.html`.
   - Keep `PaperHeader` clean and Nerfies-inspired: **no long abstract/subtitle under the title**—let the title flow straight into Authors → Affiliations + Org Logos → Footnotes → Action Pills.
3. Author `src/content/paper.mdx` using `@peerbots/core/papers` components in a natural narrative cadence (mixing readable prose sections between visual elements):
   - `<PaperTeaser>` (optional hero visual right below `PaperHeader`)
   - `<PaperAbstract tldr="..." keywords={[...]}>`
   - Narrative prose sections interspersed with `<KeyFindingCallout>` and `<FigureCard>` wrapping `@peerbots/core/charts`
   - Full-row stacked embeds when provided: `<PaperVideo>`, `<PaperPoster>`, `<PaperSlides>`
   - `<PaperAcknowledgments grants={[...]} sponsors={[...]}>`
   - `<BibTeXCitation>`
4. Wire linked cross-figure highlighting via React context whenever multiple figures share the same experimental conditions or stimuli.

### Step 4 — Verify Quality & Accessibility
- Run `npm run typecheck && npm run build` (test both `VITE_BASE_PATH=/` and `VITE_BASE_PATH=/<repo>/`).
- Verify every chart has descriptive `alt` text, explicit sample sizes (`N`), scale anchors, and rectangular data marks (`0px` corner radius).
- Verify mobile (~360px) and desktop layouts, sticky TOC anchor IDs, and keyboard navigation.
- Never commit raw participant PII or unvetted free-text responses.
