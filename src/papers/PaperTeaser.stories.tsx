import type { Meta, StoryObj } from "@storybook/react";
import { PaperTeaser } from "./PaperTeaser";

const meta: Meta<typeof PaperTeaser> = {
  title: "Papers/PaperTeaser",
  component: PaperTeaser,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    caption:
      "Teaser: 17 single-feature robot face stimuli evaluated across seven Likert perception scales and eight real-world job roles.",
    children: (
      <div className="pb:flex pb:h-48 pb:items-center pb:justify-center pb:bg-gradient-to-r pb:from-slate-900 pb:via-teal-950 pb:to-slate-900 pb:text-sm pb:font-semibold pb:text-teal-200">
        Hero Teaser Visual / Video / Interactive Preview Slot
      </div>
    ),
  },
};

export const Variations: Story = {
  args: {
    children: (
      <div className="pb:flex pb:h-36 pb:items-center pb:justify-center pb:bg-slate-100 pb:text-sm pb:text-slate-600">
        Captionless teaser container
      </div>
    ),
  },
};
