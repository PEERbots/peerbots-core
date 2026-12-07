import type { Meta, StoryObj } from "@storybook/react";
import { DivergingLikertChart } from "../charts";
import {
  BibTeXCitation,
  FigureCard,
  KeyFindingCallout,
  PaperAbstract,
  PaperAcknowledgments,
  PaperHeader,
  PaperLayout,
  PaperPoster,
  PaperSlides,
  PaperTeaser,
  PaperVideo,
} from "./index";

const peerbotsLogoSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><rect width="28" height="28" rx="6" fill="#0f766e"/><circle cx="10" cy="12" r="2.5" fill="#fff"/><circle cx="18" cy="12" r="2.5" fill="#fff"/><path d="M9 18 Q14 22 19 18" stroke="#5fc7cc" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  );

const universityLogoSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><rect width="28" height="28" rx="6" fill="#2e3a59"/><path d="M14 5 L24 10 L14 15 L4 10 Z" fill="#e86e8a"/><path d="M8 13 V20 C8 22 20 22 20 20 V13" stroke="#fff" stroke-width="2" fill="none"/></svg>`,
  );

const samplePosterSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><rect width="800" height="450" fill="#f8fafc"/><rect width="800" height="84" fill="#0f766e"/><text x="40" y="52" font-family="sans-serif" font-size="26" font-weight="bold" fill="#ffffff">Replicating Robot Face Design Guidelines — Conference Poster</text><rect x="40" y="112" width="225" height="300" rx="12" fill="#ffffff" stroke="#cbd5e1"/><rect x="288" y="112" width="225" height="300" rx="12" fill="#ffffff" stroke="#cbd5e1"/><rect x="536" y="112" width="225" height="300" rx="12" fill="#ffffff" stroke="#cbd5e1"/></svg>`,
  );

const meta: Meta<typeof PaperLayout> = {
  title: "Papers/FullPaperPage",
  component: PaperLayout,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <PaperLayout
      sections={[
        { id: "abstract", label: "Abstract" },
        { id: "figure", label: "Interactive Figure" },
        { id: "video", label: "Video" },
        { id: "poster", label: "Poster" },
        { id: "slides", label: "Slides" },
        { id: "acknowledgments", label: "Acknowledgments" },
        { id: "bibtex", label: "Citation" },
      ]}
      header={
        <PaperHeader
          venue="HRI 2026 · Accepted Paper"
          title="Replicating Robot Face Design Guidelines"
          authors={[
            {
              name: "Jane Doe",
              affiliationIndices: [1],
              equalContribution: true,
              corresponding: true,
            },
            {
              name: "Alex Smith",
              affiliationIndices: [1, 2],
              equalContribution: true,
            },
            { name: "Sam Patel", affiliationIndices: [2] },
          ]}
          affiliations={[
            { name: "Peerbots Research", logoUrl: peerbotsLogoSvg },
            { name: "Robotics Institute", logoUrl: universityLogoSvg },
          ]}
          links={[
            { label: "Paper PDF", href: "#pdf", kind: "pdf" },
            { label: "Video", href: "#video", kind: "video" },
            { label: "Code", href: "#code", kind: "code" },
            { label: "Data", href: "#data", kind: "data" },
            { label: "BibTeX", href: "#bibtex", kind: "bibtex" },
          ]}
          backLink={{
            label: "Peerbots Research",
            href: "https://peerbots.org/research/publications",
          }}
        />
      }
      footer={<span>Published by Peerbots Research</span>}
    >
      <PaperTeaser caption="Teaser: 17 single-feature robot face modifications evaluated across seven perception scales and eight job roles.">
        <div className="pb:flex pb:h-40 pb:items-center pb:justify-center pb:bg-gradient-to-r pb:from-slate-900 pb:via-teal-950 pb:to-slate-900 pb:text-sm pb:font-semibold pb:text-teal-200">
          Interactive Robot Face Teaser Visual
        </div>
      </PaperTeaser>

      <PaperAbstract
        tldr="Baseline-relative facial feature shifts replicated with Pearson r = .84 across 112 condition–scale pairs."
        keywords={["Social Robotics", "Robot Faces", "Replication", "HRI"]}
      >
        <p className="pb:m-0">
          Screen-based robot faces are widely used in social robotics, yet small visual
          modifications—removing a mouth or pupils, lowering eyelids, or adding cheeks—can
          strongly shift perceived personality and suitable roles.
        </p>
      </PaperAbstract>

      <section className="pb:mx-auto pb:max-w-3xl pb:space-y-3 pb:text-sm pb:leading-7 pb:text-slate-700">
        <h2 className="pb:m-0 pb:text-xl pb:font-extrabold pb:tracking-tight pb:text-slate-900">
          1. Study Design &amp; Facial Stimuli
        </h2>
        <p className="pb:m-0">
          We evaluated 17 single-feature robot face conditions rendered on a unified 3D Vizij
          rig—one neutral baseline and 16 targeted edits spanning eye geometry, color polarity,
          and added facial landmarks. Participants rated each stimulus across seven 5-point
          bipolar Likert scales and selected suitable real-world job roles.
        </p>
      </section>

      <KeyFindingCallout title="Key Replication Takeaway">
        Single-feature facial modifications shift perceived friendliness, trustworthiness, and
        role suitability with high cross-study consistency (r = .84).
      </KeyFindingCallout>

      <section id="figure" className="pb:space-y-4">
        <div className="pb:mx-auto pb:max-w-3xl pb:space-y-2 pb:text-sm pb:leading-7 pb:text-slate-700">
          <h2 className="pb:m-0 pb:text-xl pb:font-extrabold pb:tracking-tight pb:text-slate-900">
            2. Ordinal Likert Distributions
          </h2>
          <p className="pb:m-0">
            Rather than compressing ordinal 1–5 responses into bare means, Figure 1 displays the
            full 100%-normalized diverging distribution for each cohort so unequal sample sizes
            compare without visual distortion.
          </p>
        </div>

        <FigureCard
          figureNumber="Figure 1"
          title="Ordinal Likert Rating Distributions"
          caption="Normalized to 100% by default so cohorts with unequal sample sizes compare without length distortion."
        >
          <DivergingLikertChart
            title="Friendliness"
            subtitle="1 = Unfriendly / 5 = Friendly"
            alt="Paired diverging Likert distribution for Friendliness"
            leftAnchor="Unfriendly"
            rightAnchor="Friendly"
            data={[
              {
                id: "baseline",
                label: "Baseline",
                series: [
                  { seriesId: "orig", seriesLabel: "Orig", counts: [2, 5, 11, 18, 14] },
                  { seriesId: "rep", seriesLabel: "Rep", counts: [3, 7, 15, 25, 18] },
                ],
              },
              {
                id: "no_mouth",
                label: "No mouth",
                series: [
                  { seriesId: "orig", seriesLabel: "Orig", counts: [16, 17, 9, 5, 3] },
                  { seriesId: "rep", seriesLabel: "Rep", counts: [24, 21, 13, 7, 3] },
                ],
              },
            ]}
          />
        </FigureCard>
      </section>

      <section className="pb:mx-auto pb:max-w-3xl pb:space-y-3 pb:text-sm pb:leading-7 pb:text-slate-700">
        <h2 className="pb:m-0 pb:text-xl pb:font-extrabold pb:tracking-tight pb:text-slate-900">
          3. Discussion &amp; Conference Materials
        </h2>
        <p className="pb:m-0">
          Removing core expressive landmarks (No mouth, No pupils, Eyelids) consistently lowered
          warmth and shifted role perceptions toward security tasks, whereas adding cheeks
          increased perceived femininity while preserving friendliness. Below are the full-width
          talk video, conference poster, and Google Slides deck.
        </p>
      </section>

      <PaperVideo
        src="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        caption="Short overview talk walking through the 17 face conditions and interactive findings."
      />

      <PaperPoster
        imageUrl={samplePosterSvg}
        imageAlt="Conference poster preview"
        pdfUrl="https://example.org/poster.pdf"
        caption="Full-row conference poster preview with direct PDF download."
      />

      <PaperSlides
        src="https://docs.google.com/presentation/d/1exampleSlideDeckId/edit"
        downloadUrl="https://example.org/slides.pdf"
        caption="Interactive Google Slides presentation deck."
      />

      <PaperAcknowledgments
        grants={["NSF-IIS-2026001", "Peerbots Fellowship"]}
        sponsors={[
          { name: "National Science Foundation", logoUrl: universityLogoSvg },
          { name: "Peerbots Research", logoUrl: peerbotsLogoSvg },
        ]}
      >
        <p className="pb:m-0">
          We thank all study participants and open-source contributors who made this replication
          possible.
        </p>
      </PaperAcknowledgments>

      <BibTeXCitation
        bibtex={`@inproceedings{peerbots2026replication,\n  title={Replicating Robot Face Design Guidelines},\n  year={2026}\n}`}
      />
    </PaperLayout>
  ),
};
