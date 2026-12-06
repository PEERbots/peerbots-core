import type { Meta, StoryObj } from "@storybook/react";
import { BoxPlot } from "./BoxPlot";

const meta: Meta<typeof BoxPlot> = {
  title: "Charts/BoxPlot",
  component: BoxPlot,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Trial Inspection Time by Variant",
    subtitle: "Quartiles, 1.5× IQR whiskers, outliers, and mean diamond",
    alt: "Box plot comparing trial inspection times between Static and Dynamic variants",
    valueLabel: "Response time (seconds)",
    showPoints: true,
    data: [
      {
        id: "static",
        label: "Static",
        values: [10, 12, 14, 15, 17, 18, 19, 21, 22, 24, 39],
      },
      {
        id: "dynamic",
        label: "Dynamic",
        values: [13, 15, 16, 18, 19, 21, 22, 25, 26, 29, 32],
      },
    ],
  },
};

export const Variations: Story = {
  args: {
    title: "Precomputed Five-Number Summaries",
    subtitle: "Passing summary stats directly without raw arrays",
    alt: "Box plot rendered from precomputed five-number summaries",
    valueLabel: "Rating (1–5)",
    domain: [1, 5],
    showMean: false,
    data: [
      {
        id: "baseline",
        label: "Baseline",
        summary: { min: 2, q1: 3.5, median: 4.0, q3: 4.5, max: 5.0 },
        color: "#0f766e",
      },
      {
        id: "no_mouth",
        label: "No mouth",
        summary: { min: 1, q1: 1.5, median: 2.0, q3: 3.0, max: 4.0, outliers: [5] },
        color: "#be3455",
      },
    ],
  },
};
