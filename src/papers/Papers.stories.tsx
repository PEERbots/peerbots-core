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
          subtitle="Full composition showcasing PaperHeader, PaperTeaser, PaperAbstract, KeyFindingCallout, FigureCard, DivergingLikertChart, PaperVideo, PaperPoster, PaperSlides, PaperAcknowledgments, and BibTeXCitation."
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

      <KeyFindingCallout title="Key Replication Takeaway">
        Single-feature facial modifications shift perceived friendliness, trustworthiness, and
        role suitability with high cross-study consistency (r = .84).
      </KeyFindingCallout>

      <section id="figure">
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

      <PaperVideo
        src="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        caption="Short overview talk walking through the 17 face conditions and interactive findings."
      />

      <PaperPoster
        imageUrl={samplePosterSvg}
        imageAlt="Conference poster preview"
        pdfUrl="https://example.org/poster.pdf"
      />

      <PaperSlides
        src="https://docs.google.com/presentation/d/1exampleSlideDeckId/edit"
        downloadUrl="https://example.org/slides.pdf"
      />

      <PaperAcknowledgments
        grants={["Peerbots Fellowship"]}
        sponsors={[
          { name: "Peerbots Research", logoUrl: peerbotsLogoSvg },
          { name: "Robotics Institute", logoUrl: universityLogoSvg },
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
