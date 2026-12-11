import type { Meta, StoryObj } from "@storybook/react";
import { DivergingLikertChart } from "./DivergingLikertChart";

const meta: Meta<typeof DivergingLikertChart> = {
  title: "Charts/DivergingLikertChart",
  component: DivergingLikertChart,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Friendliness — Diverging Likert Distribution",
    subtitle: "1 = Unfriendly / 5 = Friendly",
    alt: "Paired diverging Likert chart comparing Original and Replication studies",
    leftAnchor: "Unfriendly",
    rightAnchor: "Friendly",
    footer: "Original: N = 50 · Replication: N = 68",
    data: [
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
      {
        id: "eyelids",
        label: "Eyelids",
        series: [
          { seriesId: "orig", seriesLabel: "Orig", counts: [12, 16, 11, 7, 4] },
          { seriesId: "rep", seriesLabel: "Rep", counts: [15, 19, 17, 11, 6] },
        ],
      },
      {
        id: "cheeks",
        label: "Cheeks",
        series: [
          { seriesId: "orig", seriesLabel: "Orig", counts: [1, 3, 8, 20, 18] },
          { seriesId: "rep", seriesLabel: "Rep", counts: [2, 4, 10, 26, 26] },
        ],
      },
    ],
  },
};

export const Variations: Story = {
  render: () => (
    <div className="pb:space-y-6">
      <DivergingLikertChart
        title="Separate Neutral Column (Single Series, Sorted by % Positive)"
        subtitle="1 = Strongly Disagree / 5 = Strongly Agree"
        alt="Single-series Likert chart with separate neutral column"
        leftAnchor="Disagree"
        rightAnchor="Agree"
        defaultNeutralLayout="separate"
        defaultSort="positive"
        data={[
          { id: "q1", label: "Easy to read", counts: [2, 4, 12, 24, 18] },
          { id: "q2", label: "Felt natural", counts: [5, 8, 22, 16, 9] },
          { id: "q3", label: "Distracting", counts: [20, 18, 10, 8, 4] },
        ]}
      />

      <DivergingLikertChart
        title="7-Point Likert Scale (Counts Mode)"
        subtitle="1 = Very Unlikely / 7 = Very Likely"
        alt="Seven-point Likert chart displayed in raw respondent counts"
        leftAnchor="Unlikely"
        rightAnchor="Likely"
        defaultMetric="count"
        data={[
          { id: "home", label: "Home use", counts: [2, 3, 4, 9, 14, 18, 12] },
          { id: "school", label: "Classroom", counts: [1, 2, 5, 11, 16, 19, 8] },
        ]}
      />
    </div>
  ),
};
