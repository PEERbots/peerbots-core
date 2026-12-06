import type { Meta, StoryObj } from "@storybook/react";
import { DivergingLikertChart } from "./DivergingLikertChart";
import { EffectIntervalChart } from "./EffectIntervalChart";
import { MatrixHeatmap } from "./MatrixHeatmap";
import { ScatterPlot } from "./ScatterPlot";
import { BoxPlot } from "./BoxPlot";

const meta: Meta<typeof DivergingLikertChart> = {
  title: "Charts/ResearchCharts",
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
      <EffectIntervalChart
        title="Baseline-Relative Effects (95% CI)"
        alt="Forest plot of baseline-relative effects"
        allowSignificantFilter
        seriesMeta={[
          { id: "original", label: "Original", color: "#d95f02" },
          { id: "replication", label: "Replication", color: "#1f6feb" },
        ]}
        data={[
          {
            id: "no_mouth",
            label: "No mouth",
            series: [
              { seriesId: "original", mean: -1.7, ciLow: -2.0, ciHigh: -1.4 },
              { seriesId: "replication", mean: -1.6, ciLow: -1.9, ciHigh: -1.3 },
            ],
          },
          {
            id: "small_eyes",
            label: "Small eyes",
            significantDiff: true,
            series: [
              { seriesId: "original", mean: -0.3, ciLow: -0.6, ciHigh: 0.0 },
              { seriesId: "replication", mean: -0.9, ciLow: -1.2, ciHigh: -0.6 },
            ],
          },
        ]}
      />

      <MatrixHeatmap
        title="Job Suitability Matrix"
        alt="Job suitability heatmap across robot face conditions"
        rows={[
          { id: "baseline", label: "Baseline" },
          { id: "no_mouth", label: "No mouth" },
        ]}
        columns={[
          { id: "security", label: "Security" },
          { id: "home", label: "Home" },
          { id: "education", label: "Education" },
        ]}
        cells={[
          { rowId: "baseline", colId: "security", value: 14 },
          { rowId: "baseline", colId: "home", value: 68, marker: "secondary" },
          { rowId: "baseline", colId: "education", value: 72, marker: "primary" },
          { rowId: "no_mouth", colId: "security", value: 61, marker: "primary" },
          { rowId: "no_mouth", colId: "home", value: 20 },
          { rowId: "no_mouth", colId: "education", value: 16 },
        ]}
      />

      <ScatterPlot
        title="Cross-Study Agreement"
        alt="Agreement scatter plot"
        xLabel="Original Δ"
        yLabel="Replication Δ"
        showIdentityLine
        zoomDomain={[-0.65, 0.65]}
        correlationLabel="Pearson's r = .84"
        groups={[
          { id: "friendliness", label: "Friendliness" },
          { id: "gender", label: "Gender" },
        ]}
        data={[
          { id: "1", x: -1.6, y: -1.5, shortLabel: "NM", label: "No mouth", groupId: "friendliness" },
          { id: "2", x: 1.4, y: 1.35, shortLabel: "CH", label: "Cheeks", groupId: "gender" },
          { id: "3", x: 0.15, y: 0.22, shortLabel: "EB", label: "Eyebrows", groupId: "friendliness" },
        ]}
      />

      <BoxPlot
        title="Inspection Time Distribution"
        alt="Box plot of trial response times"
        valueLabel="Seconds"
        showPoints
        data={[
          { id: "static", label: "Static", values: [10, 14, 17, 18, 21, 24, 39] },
          { id: "dynamic", label: "Dynamic", values: [13, 16, 19, 22, 26, 29, 32] },
        ]}
      />
    </div>
  ),
};
