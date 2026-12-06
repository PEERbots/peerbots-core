import type { Meta, StoryObj } from "@storybook/react";
import { MatrixHeatmap } from "./MatrixHeatmap";

const meta: Meta<typeof MatrixHeatmap> = {
  title: "Charts/MatrixHeatmap",
  component: MatrixHeatmap,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Job Suitability Frequency",
    subtitle: "Selection share (%) per robot face condition",
    alt: "Job suitability heatmap across robot face conditions and job roles",
    domain: [0, 80],
    primaryMarkerLabel: "Top-suitability job",
    secondaryMarkerLabel: "2nd place (near-tie)",
    rows: [
      { id: "baseline", label: "Baseline" },
      { id: "no_mouth", label: "No mouth" },
      { id: "cheeks", label: "Cheeks" },
    ],
    columns: [
      { id: "security", label: "Security" },
      { id: "service", label: "Service" },
      { id: "home", label: "Home" },
      { id: "entertainment", label: "Entertainment" },
      { id: "education", label: "Education" },
    ],
    cells: [
      { rowId: "baseline", colId: "security", value: 14 },
      { rowId: "baseline", colId: "service", value: 42 },
      { rowId: "baseline", colId: "home", value: 64 },
      { rowId: "baseline", colId: "entertainment", value: 70, marker: "secondary" },
      { rowId: "baseline", colId: "education", value: 74, marker: "primary" },
      { rowId: "no_mouth", colId: "security", value: 62, marker: "primary" },
      { rowId: "no_mouth", colId: "service", value: 24 },
      { rowId: "no_mouth", colId: "home", value: 18 },
      { rowId: "no_mouth", colId: "entertainment", value: 14 },
      { rowId: "no_mouth", colId: "education", value: 16 },
      { rowId: "cheeks", colId: "security", value: 8 },
      { rowId: "cheeks", colId: "service", value: 38 },
      { rowId: "cheeks", colId: "home", value: 66 },
      { rowId: "cheeks", colId: "entertainment", value: 76, marker: "primary" },
      { rowId: "cheeks", colId: "education", value: 60 },
    ],
  },
};

export const Variations: Story = {
  args: {
    title: "Custom Rose Palette & Selected Row",
    subtitle: "Raw selection counts with custom value formatter",
    alt: "Matrix heatmap variation with custom rose palette and count formatting",
    selectedRowId: "eyelids",
    colorStops: ["#fff1f2", "#fecdd3", "#fb7185", "#be123c"],
    formatValue: (v) => `${Math.round(v)} votes`,
    rows: [
      { id: "eyelids", label: "Eyelids" },
      { id: "eyebrows", label: "Eyebrows" },
    ],
    columns: [
      { id: "security", label: "Security" },
      { id: "home", label: "Home" },
      { id: "education", label: "Education" },
    ],
    cells: [
      { rowId: "eyelids", colId: "security", value: 31, marker: "primary" },
      { rowId: "eyelids", colId: "home", value: 14 },
      { rowId: "eyelids", colId: "education", value: 12 },
      { rowId: "eyebrows", colId: "security", value: 10 },
      { rowId: "eyebrows", colId: "home", value: 44, marker: "primary" },
      { rowId: "eyebrows", colId: "education", value: 41, marker: "secondary" },
    ],
  },
};
