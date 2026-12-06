import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import axe from "axe-core";
import { DivergingLikertChart } from "../DivergingLikertChart";
import { EffectIntervalChart } from "../EffectIntervalChart";
import { MatrixHeatmap } from "../MatrixHeatmap";
import { ScatterPlot } from "../ScatterPlot";
import { BoxPlot } from "../BoxPlot";

afterEach(cleanup);

describe("Research Charts (@peerbots/core/charts)", () => {
  it("renders DivergingLikertChart with metric/neutral/sort toggles, tooltips, and zero axe violations", async () => {
    const onSelect = vi.fn();
    const { container } = render(
      <DivergingLikertChart
        title="Friendliness"
        subtitle="1 = Unfriendly / 5 = Friendly"
        alt="Friendliness Likert ratings across conditions"
        leftAnchor="Unfriendly"
        rightAnchor="Friendly"
        onRowSelect={onSelect}
        data={[
          {
            id: "baseline",
            label: "Baseline",
            series: [
              { seriesId: "orig", seriesLabel: "Orig", counts: [2, 4, 10, 20, 14] },
              { seriesId: "rep", seriesLabel: "Rep", counts: [3, 6, 14, 25, 20] },
            ],
          },
          {
            id: "no_mouth",
            label: "No mouth",
            series: [
              { seriesId: "orig", seriesLabel: "Orig", counts: [15, 18, 9, 5, 3] },
              { seriesId: "rep", seriesLabel: "Rep", counts: [22, 20, 14, 8, 4] },
            ],
          },
        ]}
      />,
    );

    expect(
      screen.getByRole("region", { name: "Friendliness Likert ratings across conditions" }),
    ).toBeInTheDocument();

    // Toggle Counts and Separate Neutral
    fireEvent.click(screen.getByRole("button", { name: "Counts (n)" }));
    fireEvent.click(screen.getByRole("button", { name: "Separate Neutral" }));
    expect(screen.getByText("Neutral")).toBeInTheDocument();

    // Sort select
    fireEvent.change(screen.getByLabelText("Sort rows"), {
      target: { value: "positive" },
    });

    // Tooltip on focus
    const bar = screen.getByLabelText(/Baseline \(Orig\)/);
    fireEvent.focus(bar);
    expect(screen.getByRole("tooltip")).toHaveTextContent("N = 50");

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });

  it("renders EffectIntervalChart with significance filter, tooltip, and zero axe violations", async () => {
    const { container } = render(
      <EffectIntervalChart
        title="Baseline-relative effects"
        alt="Effect interval chart for Friendliness"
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
      />,
    );

    expect(
      screen.getByRole("region", { name: "Effect interval chart for Friendliness" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Significant Δ only"));
    expect(screen.queryByText("No mouth")).not.toBeInTheDocument();
    expect(screen.getByText("Small eyes")).toBeInTheDocument();

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });

  it("renders MatrixHeatmap with cell markers, hover status, and zero axe violations", async () => {
    const { container } = render(
      <MatrixHeatmap
        title="Job Suitability"
        alt="Job suitability heatmap"
        rows={[
          { id: "baseline", label: "Baseline" },
          { id: "no_mouth", label: "No mouth" },
        ]}
        columns={[
          { id: "security", label: "Security" },
          { id: "education", label: "Education" },
        ]}
        cells={[
          { rowId: "baseline", colId: "security", value: 12 },
          { rowId: "baseline", colId: "education", value: 74, marker: "primary" },
          { rowId: "no_mouth", colId: "security", value: 62, marker: "primary" },
          { rowId: "no_mouth", colId: "education", value: 18, marker: "secondary" },
        ]}
      />,
    );

    const cellBtn = screen.getByRole("button", {
      name: /Baseline, Education: 74.0%/,
    });
    fireEvent.mouseEnter(cellBtn);
    expect(screen.getByRole("tooltip")).toHaveTextContent("74.0%");

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });

  it("renders ScatterPlot with zoom toggle, legend filter, and zero axe violations", async () => {
    const { container } = render(
      <ScatterPlot
        title="Agreement between studies"
        alt="Scatter plot of original vs replication effects"
        xLabel="Original Δ"
        yLabel="Replication Δ"
        showIdentityLine
        zoomDomain={[-0.65, 0.65]}
        correlationLabel="Pearson's r = .84"
        groups={[
          { id: "friendliness", label: "Friendliness" },
          { id: "age", label: "Age" },
        ]}
        data={[
          { id: "1", x: -1.5, y: -1.4, shortLabel: "NM", label: "No mouth", groupId: "friendliness" },
          { id: "2", x: 0.2, y: 0.25, shortLabel: "CH", label: "Cheeks", groupId: "age" },
        ]}
      />,
    );

    expect(screen.getByText("Pearson's r = .84")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Zoom Cluster" }));
    expect(screen.getByRole("button", { name: "Reset Full View" })).toBeInTheDocument();

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });

  it("renders BoxPlot from raw values with tooltip and zero axe violations", async () => {
    const { container } = render(
      <BoxPlot
        title="Response Time"
        alt="Box plot of response times by variant"
        valueLabel="Seconds"
        showPoints
        data={[
          { id: "static", label: "Static", values: [12, 15, 18, 19, 22, 25, 42] },
          { id: "dynamic", label: "Dynamic", values: [14, 16, 20, 23, 27, 30] },
        ]}
      />,
    );

    const staticBox = screen.getByLabelText(/Static: median/);
    fireEvent.focus(staticBox);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Median:");

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });
});
