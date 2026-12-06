import type { Meta, StoryObj } from "@storybook/react";
import {
  BibTeXCitation,
  FigureCard,
  KeyFindingCallout,
  PaperHeader,
  PaperLayout,
} from "./index";

const meta: Meta<typeof PaperHeader> = {
  title: "Papers/PaperChrome",
  component: PaperHeader,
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
          subtitle="Interactive companion website built with @peerbots/core/papers and @peerbots/core/charts."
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
          backLink={{ label: "Peerbots Research", href: "https://peerbots.org/research/publications" }}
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
          title="Example Interactive Figure"
          caption="Interactive figures slot directly inside FigureCard."
        >
          <div className="pb:rounded-xl pb:bg-white pb:p-6 pb:text-center pb:text-sm pb:text-slate-500">
            Interactive chart goes here
          </div>
        </FigureCard>
      </section>
      <BibTeXCitation
        bibtex={`@inproceedings{peerbots2026replication,\n  title={Replicating Robot Face Design Guidelines},\n  year={2026}\n}`}
      />
    </PaperLayout>
  ),
};
