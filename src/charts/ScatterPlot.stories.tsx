import type { Meta, StoryObj } from "@storybook/react";
import { ScatterPlot } from "./ScatterPlot";

const meta: Meta<typeof ScatterPlot> = {
  title: "Charts/ScatterPlot",
  component: ScatterPlot,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Agreement in Baseline-Relative Effects",
    subtitle: "Original vs. Replication across condition–scale pairs",
    alt: "Scatter plot comparing original and replication baseline-relative effects",
    xLabel: "Original: deviation from baseline",
    yLabel: "Replication: deviation from baseline",
    domain: [-2.0, 2.0],
    zoomDomain: [-0.65, 0.65],
    showIdentityLine: true,
    correlationLabel: "Pearson's r = .84",
    groups: [
      { id: "friendliness", label: "Friendliness", color: "#2563eb" },
      { id: "trustworthiness", label: "Trustworthiness", color: "#d95f02" },
      { id: "gender", label: "Gender", color: "#0f766e" },
    ],
    data: [
      { id: "1", x: -1.7, y: -1.8, shortLabel: "NM", label: "No mouth", groupId: "friendliness", conditionId: "no_mouth" },
      { id: "2", x: -1.45, y: -1.5, shortLabel: "NP", label: "No pupils", groupId: "friendliness", conditionId: "no_pupils" },
      { id: "3", x: 1.45, y: 1.4, shortLabel: "CH", label: "Cheeks", groupId: "gender", conditionId: "cheeks" },
      { id: "4", x: -0.65, y: -1.0, shortLabel: "HR", label: "Hair", groupId: "gender", conditionId: "hair" },
      { id: "5", x: -0.45, y: -0.4, shortLabel: "ER", label: "Ears", groupId: "trustworthiness", conditionId: "ears" },
      { id: "6", x: 0.2, y: 0.25, shortLabel: "CH", label: "Cheeks", groupId: "friendliness", conditionId: "cheeks" },
      { id: "7", x: -0.1, y: -0.15, shortLabel: "NS", label: "Nose", groupId: "trustworthiness", conditionId: "nose" },
    ],
  },
};

export const Variations: Story = {
  args: {
    title: "Linked Condition Highlight (Cheeks Selected)",
    subtitle: "Highlights all scale points belonging to the selected condition",
    alt: "Scatter plot with Cheeks condition highlighted across scales",
    xLabel: "Study A Δ",
    yLabel: "Study B Δ",
    showIdentityLine: true,
    selectedConditionId: "cheeks",
    groups: [
      { id: "friendliness", label: "Friendliness" },
      { id: "gender", label: "Gender" },
    ],
    data: [
      { id: "1", x: -1.7, y: -1.8, shortLabel: "NM", label: "No mouth", groupId: "friendliness", conditionId: "no_mouth" },
      { id: "2", x: 1.45, y: 1.4, shortLabel: "CH", label: "Cheeks", groupId: "gender", conditionId: "cheeks" },
      { id: "3", x: 0.2, y: 0.25, shortLabel: "CH", label: "Cheeks", groupId: "friendliness", conditionId: "cheeks" },
    ],
  },
};
