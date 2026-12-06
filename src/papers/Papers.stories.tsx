import type { Meta, StoryObj } from "@storybook/react";
import { DivergingLikertChart } from "../charts";
import {
  BibTeXCitation,
  FigureCard,
  KeyFindingCallout,
  PaperHeader,
  PaperLayout,
} from "./index";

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
        { id: "overview", label: "Overview" },
        { id: "figure", label: "Interactive Figure" },
        { id: "bibtex", label: "Citation" },
      ]}
      header={
        <PaperHeader
          venue="HRI 2026 · Accepted Paper"
          title="Replicating Robot Face Design Guidelines"
          subtitle="Putting PaperLayout, PaperHeader, KeyFindingCallout, FigureCard, DivergingLikertChart, and BibTeXCitation together."
          authors={[
            { name: "Peerbots Author", affiliationIndices: [1], corresponding: true },
            { name: "Collaborator Name", affiliationIndices: [1, 2] },
          ]}
          affiliations={["Peerbots Research", "Partner University"]}
          links={[
            { label: "Paper PDF", href: "#pdf", kind: "pdf" },
            { label: "Code", href: "#code", kind: "code" },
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
      <section id="overview">
        <KeyFindingCallout title="Key Replication Takeaway">
          Single-feature facial modifications shift perceived friendliness, trustworthiness, and
          role suitability with high cross-study consistency (r = .84).
        </KeyFindingCallout>
      </section>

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

      <BibTeXCitation
        bibtex={`@inproceedings{peerbots2026replication,\n  title={Replicating Robot Face Design Guidelines},\n  year={2026}\n}`}
      />
    </PaperLayout>
  ),
};
