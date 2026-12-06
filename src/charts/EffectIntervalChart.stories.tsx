import type { Meta, StoryObj } from "@storybook/react";
import { CHART_PALETTES } from "./ChartConfig";
import { EffectIntervalChart } from "./EffectIntervalChart";

const meta: Meta<typeof EffectIntervalChart> = {
  title: "Charts/EffectIntervalChart",
  component: EffectIntervalChart,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Baseline-Relative Effects (Friendliness)",
    subtitle: "(1) Unfriendly – (5) Friendly · Mean paired deviation + 95% CI",
    alt: "Forest plot of baseline-relative effects across robot face conditions",
    domain: [-2.2, 2.2],
    allowSignificantFilter: true,
    significantDiffLabel: "Welch's t-test: Δ significant (p < .05)",
    seriesMeta: [
      { id: "original", label: "Original (N = 50)", color: CHART_PALETTES.comparison.primary },
      { id: "replication", label: "Replication (N = 68)", color: CHART_PALETTES.comparison.secondary },
    ],
    data: [
      {
        id: "no_mouth",
        label: "No mouth",
        series: [
          { seriesId: "original", mean: -1.7, ciLow: -2.04, ciHigh: -1.36 },
          { seriesId: "replication", mean: -1.8, ciLow: -2.09, ciHigh: -1.51 },
        ],
      },
      {
        id: "small_eyes",
        label: "Small eyes",
        significantDiff: true,
        diffNote: "Welch's t-test: p = .012",
        series: [
          { seriesId: "original", mean: -0.35, ciLow: -0.69, ciHigh: -0.01 },
          { seriesId: "replication", mean: -1.0, ciLow: -1.29, ciHigh: -0.71 },
        ],
      },
      {
        id: "cheeks",
        label: "Cheeks",
        series: [
          { seriesId: "original", mean: 0.2, ciLow: -0.14, ciHigh: 0.54 },
          { seriesId: "replication", mean: 0.25, ciLow: -0.04, ciHigh: 0.54 },
        ],
      },
    ],
  },
};

export const Variations: Story = {
  args: {
    title: "Single-Study Effect Sizes (Highlighted Row)",
    subtitle: "Mean change from control with 95% CI",
    alt: "Single-series effect interval chart with selected row",
    selectedRowId: "eyebrows",
    seriesMeta: [{ id: "study", label: "Study Cohort (N = 68)", color: "#0f766e" }],
    data: [
      {
        id: "hair",
        label: "Hair",
        series: [{ seriesId: "study", mean: 0.35, ciLow: 0.08, ciHigh: 0.62 }],
      },
      {
        id: "eyebrows",
        label: "Eyebrows",
        series: [{ seriesId: "study", mean: 0.55, ciLow: 0.26, ciHigh: 0.84 }],
      },
      {
        id: "no_pupils",
        label: "No pupils",
        series: [{ seriesId: "study", mean: -0.8, ciLow: -1.12, ciHigh: -0.48 }],
      },
    ],
  },
};
