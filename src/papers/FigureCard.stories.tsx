import type { Meta, StoryObj } from "@storybook/react";
import { FigureCard } from "./FigureCard";

const meta: Meta<typeof FigureCard> = {
  title: "Papers/FigureCard",
  component: FigureCard,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: "fig-4",
    figureNumber: "Figure 4",
    title: "Job Suitability Frequency Across Face Conditions",
    caption:
      "Figure captions support rich inline formatting and explain interactive controls below the visualization.",
    children: (
      <div className="pb:rounded-xl pb:border pb:border-dashed pb:border-slate-300 pb:bg-white pb:p-8 pb:text-center pb:text-sm pb:text-slate-500">
        Interactive visualization slot
      </div>
    ),
  },
};

export const Variations: Story = {
  args: {
    figureNumber: "Figure 5",
    title: "FigureCard with Custom Toolbar Controls",
    controls: (
      <div className="pb:flex pb:gap-1.5">
        <button
          type="button"
          className="pb:rounded-full pb:bg-slate-900 pb:px-3 pb:py-1 pb:text-xs pb:font-semibold pb:text-white"
        >
          Friendliness
        </button>
        <button
          type="button"
          className="pb:rounded-full pb:border pb:border-slate-200 pb:bg-white pb:px-3 pb:py-1 pb:text-xs pb:font-semibold pb:text-slate-700"
        >
          Trustworthiness
        </button>
      </div>
    ),
    caption: "Controls render neatly in the top-right header bar and wrap cleanly on mobile.",
    children: (
      <div className="pb:rounded-xl pb:border pb:border-slate-200 pb:bg-white pb:p-6 pb:text-center pb:text-sm pb:text-slate-500">
        Chart content with interactive scale tabs above
      </div>
    ),
  },
};
