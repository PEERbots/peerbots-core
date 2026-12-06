import { useMemo, useState } from "react";
import { ascending, mean as d3Mean, quantileSorted } from "d3-array";
import { scaleLinear } from "d3-scale";
import clsx from "clsx";
import {
  CHART_PALETTES,
  ChartContainer,
  type ChartConfig,
} from "./ChartConfig";

export interface BoxPlotSummary {
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  mean?: number;
  outliers?: number[];
}

export interface BoxPlotItem {
  id: string;
  label: string;
  /** Raw numeric samples (quartiles & 1.5x IQR whiskers computed automatically). */
  values?: number[];
  /** Or provide precomputed summary statistics directly. */
  summary?: BoxPlotSummary;
  color?: string;
}

export interface BoxPlotProps {
  data: BoxPlotItem[];
  alt: string;
  title?: string;
  subtitle?: string;
  valueLabel?: string;
  /** Explicit `[min, max]` value domain. */
  domain?: [number, number];
  /**
   * Overlay jittered raw points when `values` are provided.
   * Defaults to `true` automatically for small-to-moderate cohorts (`values.length <= 100`)
   * so individual observations and bimodality stay visible (Chalabi / Cairo).
   */
  showPoints?: boolean;
  /** Show mean diamond marker (default: true). */
  showMean?: boolean;
  config?: ChartConfig;
  footer?: string;
  className?: string;
}

function computeSummary(values: number[]): BoxPlotSummary {
  const sorted = [...values].sort(ascending);
  const q1 = quantileSorted(sorted, 0.25) ?? sorted[0] ?? 0;
  const median = quantileSorted(sorted, 0.5) ?? sorted[0] ?? 0;
  const q3 = quantileSorted(sorted, 0.75) ?? sorted[sorted.length - 1] ?? 0;
  const iqr = q3 - q1;
  const lowFence = q1 - 1.5 * iqr;
  const highFence = q3 + 1.5 * iqr;

  const inliers = sorted.filter((v) => v >= lowFence && v <= highFence);
  const outliers = sorted.filter((v) => v < lowFence || v > highFence);

  return {
    min: inliers[0] ?? sorted[0] ?? 0,
    q1,
    median,
    q3,
    max: inliers[inliers.length - 1] ?? sorted[sorted.length - 1] ?? 0,
    mean: d3Mean(sorted),
    outliers,
  };
}

/**
 * Horizontal statistical box-and-whisker plot built on `d3-array` and `d3-scale`.
 * Accepts either raw numeric arrays or precomputed five-number summaries.
 */
export function BoxPlot({
  data,
  alt,
  title,
  subtitle,
  valueLabel,
  domain,
  showPoints,
  showMean = true,
  config,
  footer,
  className,
}: BoxPlotProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const computed = useMemo(() => {
    return data.map((item, idx) => {
      const summary =
        item.summary ??
        (item.values && item.values.length > 0
          ? computeSummary(item.values)
          : { min: 0, q1: 0, median: 0, q3: 0, max: 0 });
      return {
        item,
        summary,
        color:
          item.color ??
          CHART_PALETTES.categorical[idx % CHART_PALETTES.categorical.length],
      };
    });
  }, [data]);

  if (data.length === 0) return null;

  let minV = Infinity;
  let maxV = -Infinity;
  for (const c of computed) {
    minV = Math.min(minV, c.summary.min, ...(c.summary.outliers ?? []));
    maxV = Math.max(maxV, c.summary.max, ...(c.summary.outliers ?? []));
  }
  const span = Math.max(maxV - minV, 1);
  const xDomain: [number, number] = domain ?? [
    minV - span * 0.08,
    maxV + span * 0.08,
  ];

  const labelColWidth = 124;
  const plotWidth = 440;
  const rightPad = 20;
  const totalWidth = labelColWidth + plotWidth + rightPad;
  const rowHeight = 36;
  const topPad = 14;
  const bottomPad = valueLabel ? 42 : 28;
  const totalHeight = topPad + computed.length * rowHeight + bottomPad;

  const xScale = scaleLinear()
    .domain(xDomain)
    .range([labelColWidth, labelColWidth + plotWidth]);
  const ticks = xScale.ticks(6);

  const hoveredEntry = hoveredId
    ? computed.find((c) => c.item.id === hoveredId) ?? null
    : null;

  return (
    <ChartContainer
      alt={alt}
      title={title}
      subtitle={subtitle}
      footer={footer}
      config={config}
      className={className}
    >
      <div className="pb:relative pb:w-full pb:overflow-x-auto">
        <svg
          viewBox={`0 0 ${totalWidth} ${totalHeight}`}
          className="pb:block pb:h-auto pb:w-full pb:min-w-[460px]"
          role="img"
          aria-label={alt}
        >
          {ticks.map((t) => {
            const tx = xScale(t);
            return (
              <g key={`tick-${t}`}>
                <line
                  x1={tx}
                  x2={tx}
                  y1={topPad}
                  y2={totalHeight - bottomPad}
                  stroke="#e2e8f0"
                  strokeWidth={1}
                />
                <text
                  x={tx}
                  y={totalHeight - bottomPad + 16}
                  textAnchor="middle"
                  className="pb:fill-slate-500 pb:text-[10px]"
                >
                  {t}
                </text>
              </g>
            );
          })}

          {valueLabel && (
            <text
              x={labelColWidth + plotWidth / 2}
              y={totalHeight - 8}
              textAnchor="middle"
              className="pb:fill-slate-600 pb:text-[11px] pb:font-semibold"
            >
              {valueLabel}
            </text>
          )}

          {computed.map(({ item, summary, color }, idx) => {
            const cy = topPad + idx * rowHeight + rowHeight / 2;
            const boxH = 16;
            const isHovered = hoveredId === item.id;

            const ariaDesc = `${item.label}: median ${summary.median.toFixed(2)}, IQR ${summary.q1.toFixed(2)} to ${summary.q3.toFixed(2)}, range ${summary.min.toFixed(2)} to ${summary.max.toFixed(2)}`;

            return (
              <g
                key={item.id}
                tabIndex={0}
                role="graphics-symbol"
                aria-label={ariaDesc}
                className="pb:outline-none"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
              >
                {isHovered && (
                  <rect
                    x={0}
                    y={cy - rowHeight / 2 + 2}
                    width={totalWidth}
                    height={rowHeight - 4}
                    rx={6}
                    fill="rgba(15, 118, 110, 0.06)"
                  />
                )}

                <text
                  x={labelColWidth - 10}
                  y={cy + 3.5}
                  textAnchor="end"
                  className={clsx(
                    "pb:text-[11px]",
                    isHovered
                      ? "pb:fill-slate-900 pb:font-bold"
                      : "pb:fill-slate-700 pb:font-medium",
                  )}
                >
                  {item.label}
                </text>

                {/* Whisker line */}
                <line
                  x1={xScale(summary.min)}
                  x2={xScale(summary.max)}
                  y1={cy}
                  y2={cy}
                  stroke={color}
                  strokeWidth={1.5}
                />
                {/* Whisker caps */}
                <line
                  x1={xScale(summary.min)}
                  x2={xScale(summary.min)}
                  y1={cy - 5}
                  y2={cy + 5}
                  stroke={color}
                  strokeWidth={1.5}
                />
                <line
                  x1={xScale(summary.max)}
                  x2={xScale(summary.max)}
                  y1={cy - 5}
                  y2={cy + 5}
                  stroke={color}
                  strokeWidth={1.5}
                />

                {/* IQR Box */}
                <rect
                  x={xScale(summary.q1)}
                  y={cy - boxH / 2}
                  width={Math.max(2, xScale(summary.q3) - xScale(summary.q1))}
                  height={boxH}
                  rx={3}
                  fill={color}
                  fillOpacity={0.22}
                  stroke={color}
                  strokeWidth={1.5}
                />

                {/* Median line */}
                <line
                  x1={xScale(summary.median)}
                  x2={xScale(summary.median)}
                  y1={cy - boxH / 2}
                  y2={cy + boxH / 2}
                  stroke={color}
                  strokeWidth={2.5}
                />

                {/* Mean diamond */}
                {showMean && summary.mean !== undefined && (
                  <polygon
                    points={`${xScale(summary.mean)},${cy - 4} ${xScale(summary.mean) + 4},${cy} ${xScale(summary.mean)},${cy + 4} ${xScale(summary.mean) - 4},${cy}`}
                    fill="#0f172a"
                  />
                )}

                {/* Outliers */}
                {(summary.outliers ?? []).map((o, oIdx) => (
                  <circle
                    key={oIdx}
                    cx={xScale(o)}
                    cy={cy}
                    r={2.5}
                    fill="none"
                    stroke={color}
                    strokeWidth={1.25}
                  />
                ))}

                {/* Optional raw points (auto-shown when N <= 100 unless disabled) */}
                {(showPoints ??
                  (item.values !== undefined && item.values.length <= 100)) &&
                  (item.values ?? []).map((v, vIdx) => {
                    const jitter = ((vIdx % 5) - 2) * 2.5;
                    return (
                      <circle
                        key={vIdx}
                        cx={xScale(v)}
                        cy={cy + jitter}
                        r={2}
                        fill={color}
                        fillOpacity={0.55}
                      />
                    );
                  })}
              </g>
            );
          })}
        </svg>

        {hoveredEntry && (
          <div
            role="tooltip"
            className="pb:pointer-events-none pb:absolute pb:right-3 pb:top-3 pb:z-20 pb:w-52 pb:rounded-xl pb:border pb:border-slate-200 pb:bg-slate-900/95 pb:p-3 pb:text-xs pb:text-white pb:shadow-lg"
          >
            <div className="pb:mb-1 pb:font-semibold">
              {hoveredEntry.item.label}
              {hoveredEntry.item.values && (
                <span className="pb:ml-1.5 pb:font-normal pb:text-slate-300">
                  (n = {hoveredEntry.item.values.length})
                </span>
              )}
            </div>
            <div className="pb:space-y-0.5 pb:font-mono pb:text-[11px] pb:text-slate-200">
              <div>Median: {hoveredEntry.summary.median.toFixed(2)}</div>
              <div>
                IQR: [{hoveredEntry.summary.q1.toFixed(2)},{" "}
                {hoveredEntry.summary.q3.toFixed(2)}]
              </div>
              <div>
                Whiskers: [{hoveredEntry.summary.min.toFixed(2)},{" "}
                {hoveredEntry.summary.max.toFixed(2)}]
              </div>
              {hoveredEntry.summary.mean !== undefined && (
                <div>Mean: {hoveredEntry.summary.mean.toFixed(2)}</div>
              )}
            </div>
          </div>
        )}
      </div>
    </ChartContainer>
  );
}
