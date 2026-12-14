import type { Meta, StoryObj } from "@storybook/react";
import { KeyFindingCallout } from "./KeyFindingCallout";

const meta: Meta<typeof KeyFindingCallout> = {
  title: "Papers/KeyFindingCallout",
  component: KeyFindingCallout,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    eyebrow: "Key Finding",
    title: "High Cross-Study Agreement (r = .84)",
    variant: "teal",
    children:
      "Baseline-relative effects replicated closely across 112 condition–scale pairs between Original (N = 50) and Replication (N = 68).",
  },
};

export const Variations: Story = {
  render: () => (
    <div className="pb:space-y-4">
      <KeyFindingCallout
        eyebrow="Design Caution"
        title="Removing Core Features Strongly Reduces Warmth"
        variant="pink"
      >
        Removing the mouth or pupils produced the largest negative shifts across friendliness,
        trustworthiness, and overall likability in both cohorts.
      </KeyFindingCallout>
      <KeyFindingCallout
        eyebrow="Methodology Note"
        title="Precomputed Statistics"
        variant="slate"
      >
        All p-values and 95% confidence intervals are precomputed in Python before publishing to
        the interactive companion site.
      </KeyFindingCallout>
    </div>
  ),
};
