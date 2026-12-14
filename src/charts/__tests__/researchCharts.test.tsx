import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import axe from "axe-core";
import { DivergingLikertChart } from "../DivergingLikertChart";
import { EffectIntervalChart } from "../EffectIntervalChart";
import { MatrixHeatmap } from "../MatrixHeatmap";
import { ScatterPlot } from "../ScatterPlot";
import { BoxPlot } from "../BoxPlot";
import { LineGraph } from "../LineGraph";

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

  it("renders EffectIntervalChart with nested inner CIs, sample size n, significance filter, and zero axe violations", async () => {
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
              { seriesId: "original", mean: -1.7, ciLow: -2.0, ciHigh: -1.4, innerCiLow: -1.85, innerCiHigh: -1.55, n: 50 },
              { seriesId: "replication", mean: -1.6, ciLow: -1.9, ciHigh: -1.3, innerCiLow: -1.75, innerCiHigh: -1.45, n: 68 },
            ],
          },
          {
            id: "small_eyes",
            label: "Small eyes",
            significantDiff: true,
            series: [
              { seriesId: "original", mean: -0.3, ciLow: -0.6, ciHigh: 0.0, n: 50 },
              { seriesId: "replication", mean: -0.9, ciLow: -1.2, ciHigh: -0.6, n: 68 },
            ],
          },
        ]}
      />,
    );

    const row = screen.getByLabelText(/No mouth:/);
    fireEvent.focus(row);
    expect(screen.getByRole("tooltip")).toHaveTextContent("(n=50)");

    fireEvent.click(screen.getByLabelText("Significant Δ only"));
    expect(screen.queryByText("No mouth")).not.toBeInTheDocument();
    expect(screen.getByText("Small eyes")).toBeInTheDocument();

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });

  it("renders MatrixHeatmap with inline Show values toggle, markers, hover status, and zero axe violations", async () => {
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

    fireEvent.click(screen.getByLabelText("Show values"));
    expect(screen.getByText("74")).toBeInTheDocument();

    const cellBtn = screen.getByRole("button", {
      name: /Baseline, Education: 74.0%/,
    });
    fireEvent.mouseEnter(cellBtn);
    expect(screen.getByRole("tooltip")).toHaveTextContent("74.0%");

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });

  it("renders ScatterPlot with OLS trend line, zoom toggle, legend filter, and zero axe violations", async () => {
    const { container } = render(
      <ScatterPlot
        title="Agreement between studies"
        alt="Scatter plot of original vs replication effects"
        xLabel="Original Δ"
        yLabel="Replication Δ"
        showIdentityLine
        showTrendLine
        zoomDomain={[-0.65, 0.65]}
        correlationLabel="Pearson's r = .84"
        groups={[
          { id: "friendliness", label: "Friendliness" },
          { id: "age", label: "Age" },
        ]}
        data={[
          { id: "1", x: -1.5, y: -1.4, shortLabel: "NM", label: "No mouth", groupId: "friendliness" },
          { id: "2", x: 0.2, y: 0.25, shortLabel: "CH", label: "Cheeks", groupId: "age" },
          { id: "3", x: 0.8, y: 0.75, shortLabel: "EB", label: "Eyebrows", groupId: "friendliness" },
        ]}
      />,
    );

    expect(screen.getByText("Pearson's r = .84")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Zoom Cluster" }));
    expect(screen.getByRole("button", { name: "Reset Full View" })).toBeInTheDocument();

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });

  it("renders BoxPlot with auto jitter points for small N, sample size tooltip, and zero axe violations", async () => {
    const { container } = render(
      <BoxPlot
        title="Response Time"
        alt="Box plot of response times by variant"
        valueLabel="Seconds"
        data={[
          { id: "static", label: "Static", values: [12, 15, 18, 19, 22, 25, 42] },
          { id: "dynamic", label: "Dynamic", values: [14, 16, 20, 23, 27, 30] },
        ]}
      />,
    );

    const staticBox = screen.getByLabelText(/Static: median/);
    fireEvent.focus(staticBox);
    expect(screen.getByRole("tooltip")).toHaveTextContent("(n = 7)");

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });

  it("renders LineGraph with uncertainty ribbon, keyboard-focusable highlight points, and zero axe violations", async () => {
    const { container } = render(
      <LineGraph
        alt="Trial latency trend with 95% confidence ribbon"
        xUnit="s"
        yUnit="ms"
        data={[
          { x: 0, y: 1.0, yLow: 0.8, yHigh: 1.2 },
          { x: 10, y: 1.5, yLow: 1.2, yHigh: 1.8 },
          { x: 20, y: 1.3, yLow: 1.1, yHigh: 1.5 },
        ]}
        highlightPoints={[{ x: 10, y: 1.5, label: "Peak at 10s" }]}
      />,
    );

    const pt = screen.getByLabelText("Peak at 10s");
    fireEvent.focus(pt);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Peak at 10s");

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });
});
