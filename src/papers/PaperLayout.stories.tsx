import type { Meta, StoryObj } from "@storybook/react";
import { PaperLayout } from "./PaperLayout";
import { PaperHeader } from "./PaperHeader";

const meta: Meta<typeof PaperLayout> = {
  title: "Papers/PaperLayout",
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
        { id: "intro", label: "Introduction" },
        { id: "methods", label: "Methods" },
        { id: "results", label: "Results" },
      ]}
      header={
        <PaperHeader
          venue="Peerbots Research"
          title="PaperLayout with Sticky Section Navigation"
          authors={[{ name: "Peerbots Team" }]}
        />
      }
      footer={<span>Peerbots Research · Layout Footer</span>}
    >
      <section id="intro" className="pb:rounded-xl pb:border pb:border-slate-200 pb:p-6">
        <h2 className="pb:m-0 pb:text-lg pb:font-bold">Introduction</h2>
        <p className="pb:mt-2 pb:text-sm pb:text-slate-600">
          On wide viewports, the left sidebar renders a sticky table of contents with scroll spy.
        </p>
      </section>
      <section id="methods" className="pb:rounded-xl pb:border pb:border-slate-200 pb:p-6">
        <h2 className="pb:m-0 pb:text-lg pb:font-bold">Methods</h2>
        <p className="pb:mt-2 pb:text-sm pb:text-slate-600">
          Main content flows cleanly inside a responsive column alongside the TOC.
        </p>
      </section>
      <section id="results" className="pb:rounded-xl pb:border pb:border-slate-200 pb:p-6">
        <h2 className="pb:m-0 pb:text-lg pb:font-bold">Results</h2>
        <p className="pb:mt-2 pb:text-sm pb:text-slate-600">
          Interactive figures and callouts sit directly inside the main column.
        </p>
      </section>
    </PaperLayout>
  ),
};

export const Variations: Story = {
  render: () => (
    <PaperLayout footer={<span>Single-column layout without sidebar TOC</span>}>
      <div className="pb:rounded-xl pb:border pb:border-slate-200 pb:p-6 pb:text-sm pb:text-slate-600">
        When <code>sections</code> is omitted, PaperLayout renders a clean full-width reading container.
      </div>
    </PaperLayout>
  ),
};
