import { useState } from "react";
import { scaleLinear } from "d3-scale";
import clsx from "clsx";
import {
  CHART_PALETTES,
  ChartContainer,
  ChartLegend,
  type ChartConfig,
} from "./ChartConfig";

export interface EffectIntervalSeriesPoint {
  /** Series key (e.g. "original" | "replication"). */
  seriesId: string;
  /** Point estimate (e.g. mean paired deviation from baseline). */
  mean: number;
  /** Lower bound of outer confidence interval (e.g. 95% CI low). */
  ciLow: number;
  /** Upper bound of outer confidence interval (e.g. 95% CI high). */
  ciHigh: number;
  /** Optional lower bound of nested inner confidence interval (e.g. 50% or 80% CI). */
  innerCiLow?: number;
  /** Optional upper bound of nested inner confidence interval (e.g. 50% or 80% CI). */
  innerCiHigh?: number;
  /** Optional sample size shown automatically in tooltips. */
  n?: number;
  /** Optional significance badge (e.g. "*", "**", "***"). */
  sig?: string;
}

export interface EffectIntervalRow {
  /** Unique condition ID. */
  id: string;
  /** Display label on the left axis. */
  label: string;
  /** Series estimates plotted on this row. */
  series: EffectIntervalSeriesPoint[];
  /** Highlight this row (e.g. significant cross-study Welch's t-test difference). */
  significantDiff?: boolean;
  /** Optional p-value or note for tooltip. */
  diffNote?: string;
}

export interface EffectIntervalSeriesMeta {
  id: string;
  label: string;
  color: string;
}

export interface EffectIntervalChartProps {
  /** Condition rows to plot. */
  data: EffectIntervalRow[];
  /** Series metadata (order determines vertical offset within each row). */
  seriesMeta: EffectIntervalSeriesMeta[];
  /** Accessible description of the chart. */
  alt: string;
  /** Optional chart title. */
  title?: string;
  /** Optional subtitle (e.g. "(1) Unfriendly – (5) Friendly"). */
  subtitle?: string;
  /** Value of the dashed reference line (default: 0). */
  referenceValue?: number;
  /** Explicit X domain `[min, max]`. Auto-computed symmetrically when omitted. */
  domain?: [number, number];
  /** Legend label for `significantDiff` highlighted rows. */
  significantDiffLabel?: string;
  /** Optional filter toggle to show only rows with `significantDiff === true`. */
  allowSignificantFilter?: boolean;
  /** Optional ChartConfig for CSS variable theming. */
  config?: ChartConfig;
  /** External row ID to highlight (linked brushing). */
  highlightedRowId?: string | null;
  /** External row ID currently selected. */
  selectedRowId?: string | null;
  onRowHover?: (rowId: string | null) => void;
  onRowSelect?: (rowId: string) => void;
  footer?: string;
  className?: string;
}

/**
 * Forest / confidence-interval plot for baseline-relative effect sizes.
 *
 * Replaces dynamite (bar + error-bar) charts with perceptually accurate
 * dot-and-interval graphics, supporting multi-study overlays and row-level
 * significance bands.
 */
export function EffectIntervalChart({
  data,
  seriesMeta,
  alt,
  title,
  subtitle,
  referenceValue = 0,
  domain,
  significantDiffLabel = "Significant difference (p < .05)",
  allowSignificantFilter = false,
  config,
  highlightedRowId,
  selectedRowId,
  onRowHover,
  onRowSelect,
  footer,
  className,
}: EffectIntervalChartProps) {
  const [onlySignificant, setOnlySignificant] = useState(false);
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);

  if (data.length === 0) return null;

  const visibleRows = onlySignificant
    ? data.filter((r) => r.significantDiff)
    : data;

  // Compute domain using all data so axis stays stable when filtering
  let minVal = referenceValue;
  let maxVal = referenceValue;
  for (const row of data) {
    for (const s of row.series) {
      minVal = Math.min(minVal, s.ciLow, s.mean);
      maxVal = Math.max(maxVal, s.ciHigh, s.mean);
    }
  }
  const maxAbs = Math.max(Math.abs(minVal), Math.abs(maxVal), 0.5);
  const paddedMax = Math.ceil(maxAbs * 2) / 2;
  const xDomain: [number, number] = domain ?? [-paddedMax, paddedMax];

  const labelColWidth = 120;
  const plotWidth = 440;
  const rightPad = 24;
  const totalWidth = labelColWidth + plotWidth + rightPad;
  const rowHeight = Math.max(26, seriesMeta.length * 12 + 10);
  const topPad = 14;
  const bottomPad = 28;
  const totalHeight =
    topPad + Math.max(1, visibleRows.length) * rowHeight + bottomPad;

  const xScale = scaleLinear()
    .domain(xDomain)
    .range([labelColWidth, labelColWidth + plotWidth]);

  const ticks = xScale.ticks(5);
  const refX = xScale(referenceValue);
  const metaById = Object.fromEntries(seriesMeta.map((m) => [m.id, m]));
  const hasAnySignificant = data.some((r) => r.significantDiff);

  const legendItems = [
    ...seriesMeta.map((m) => ({
      key: m.id,
      label: m.label,
      color: m.color,
      shape: "dot" as const,
    })),
    ...(hasAnySignificant
      ? [
          {
            key: "__sig__",
            label: significantDiffLabel,
            color: CHART_PALETTES.comparison.highlightBorder,
            shape: "swatch" as const,
          },
        ]
      : []),
  ];

  const toolbar =
    allowSignificantFilter && hasAnySignificant ? (
      <label className="pb:inline-flex pb:cursor-pointer pb:items-center pb:gap-1.5 pb:rounded-lg pb:border pb:border-slate-200 pb:bg-slate-50 pb:px-2.5 pb:py-1 pb:text-xs pb:font-medium pb:text-slate-700">
        <input
          type="checkbox"
          checked={onlySignificant}
          onChange={(e) => setOnlySignificant(e.target.checked)}
          className="pb:accent-teal-700"
        />
        <span>Significant Δ only</span>
      </label>
    ) : undefined;

  const activeRow = hoveredRowId
    ? visibleRows.find((r) => r.id === hoveredRowId) ?? null
    : null;
  const activeRowIndex = activeRow
    ? visibleRows.findIndex((r) => r.id === activeRow.id)
    : -1;

  return (
    <ChartContainer
      alt={alt}
      title={title}
      subtitle={subtitle}
      toolbar={toolbar}
      legend={<ChartLegend items={legendItems} />}
      footer={footer}
      config={config}
      className={className}
    >
      <div className="pb:relative pb:w-full pb:overflow-x-auto">
        {visibleRows.length === 0 ? (
          <p className="pb:py-8 pb:text-center pb:text-xs pb:text-slate-500">
            No conditions meet the current filter.
          </p>
        ) : (
          <svg
            viewBox={`0 0 ${totalWidth} ${totalHeight}`}
            className="pb:block pb:h-auto pb:w-full pb:min-w-[460px]"
            role="img"
            aria-label={alt}
          >
            {/* Vertical grid lines */}
            {ticks.map((t) => {
              const tx = xScale(t);
              const isRef = t === referenceValue;
              return (
                <g key={`tick-${t}`}>
                  <line
                    x1={tx}
                    x2={tx}
                    y1={topPad}
                    y2={totalHeight - bottomPad}
                    stroke={isRef ? "#475569" : "#e2e8f0"}
                    strokeWidth={isRef ? 1.25 : 1}
                    strokeDasharray={isRef ? "4 3" : undefined}
                  />
                  <text
                    x={tx}
                    y={totalHeight - 10}
                    textAnchor="middle"
                    className="pb:fill-slate-500 pb:text-[10px]"
                  >
                    {t > 0 ? `+${t}` : t}
                  </text>
                </g>
              );
            })}

            {/* Reference baseline line if not in ticks */}
            {!ticks.includes(referenceValue) && (
              <line
                x1={refX}
                x2={refX}
                y1={topPad}
                y2={totalHeight - bottomPad}
                stroke="#475569"
                strokeWidth={1.25}
                strokeDasharray="4 3"
              />
            )}

            {/* Rows */}
            {visibleRows.map((row, idx) => {
              const y = topPad + idx * rowHeight;
              const isHighlighted =
                highlightedRowId === row.id ||
                selectedRowId === row.id ||
                hoveredRowId === row.id;
              const isDimmed =
                Boolean(highlightedRowId || selectedRowId) && !isHighlighted;

              const seriesCount = seriesMeta.length;
              const offsetStep = seriesCount > 1 ? 8 : 0;

              const ariaDesc = `${row.label}: ${row.series
                .map((s) => {
                  const m = metaById[s.seriesId];
                  return `${m?.label ?? s.seriesId} ${s.mean >= 0 ? "+" : ""}${s.mean.toFixed(2)} (95% CI ${s.ciLow.toFixed(2)} to ${s.ciHigh.toFixed(2)})`;
                })
                .join(", ")}`;

              return (
                <g
                  key={row.id}
                  tabIndex={0}
                  role="graphics-symbol"
                  aria-label={ariaDesc}
                  className={clsx(
                    "pb:outline-none pb:transition-opacity",
                    onRowSelect && "pb:cursor-pointer",
                  )}
                  style={{ opacity: isDimmed ? 0.35 : 1 }}
                  onMouseEnter={() => {
                    setHoveredRowId(row.id);
                    onRowHover?.(row.id);
                  }}
                  onMouseLeave={() => {
                    setHoveredRowId(null);
                    onRowHover?.(null);
                  }}
                  onFocus={() => {
                    setHoveredRowId(row.id);
                    onRowHover?.(row.id);
                  }}
                  onBlur={() => {
                    setHoveredRowId(null);
                    onRowHover?.(null);
                  }}
                  onClick={() => onRowSelect?.(row.id)}
                >
                  {/* Significance highlight band */}
                  {row.significantDiff && (
                    <rect
                      x={labelColWidth}
                      y={y + 2}
                      width={plotWidth}
                      height={rowHeight - 4}
                      rx={4}
                      fill={CHART_PALETTES.comparison.highlightBg}
                      stroke={CHART_PALETTES.comparison.highlightBorder}
                      strokeWidth={0.75}
                    />
                  )}

                  {/* Interactive selection band */}
                  {isHighlighted && (
                    <rect
                      x={0}
                      y={y + 1}
                      width={totalWidth}
                      height={rowHeight - 2}
                      rx={5}
                      fill="rgba(15, 118, 110, 0.08)"
                    />
                  )}

                  {/* Row label */}
                  <text
                    x={labelColWidth - 10}
                    y={y + rowHeight / 2 + 3.5}
                    textAnchor="end"
                    className={clsx(
                      "pb:text-[11px]",
                      isHighlighted
                        ? "pb:fill-slate-900 pb:font-bold"
                        : "pb:fill-slate-700 pb:font-medium",
                    )}
                  >
                    {row.label}
                  </text>

                  {/* Intervals + dots */}
                  {row.series.map((s) => {
                    const sIdx = seriesMeta.findIndex((m) => m.id === s.seriesId);
                    const meta = metaById[s.seriesId];
                    const color = meta?.color ?? "#0f766e";
                    const cy =
                      y +
                      rowHeight / 2 +
                      (sIdx - (seriesCount - 1) / 2) * offsetStep;
                    const xLow = xScale(s.ciLow);
                    const xHigh = xScale(s.ciHigh);
                    const xMean = xScale(s.mean);

                    return (
                      <g key={`${row.id}-${s.seriesId}`}>
                        <line
                          x1={xLow}
                          x2={xHigh}
                          y1={cy}
                          y2={cy}
                          stroke={color}
                          strokeWidth={1.75}
                          strokeLinecap="round"
                        />
                        {s.innerCiLow !== undefined &&
                          s.innerCiHigh !== undefined && (
                            <line
                              x1={xScale(s.innerCiLow)}
                              x2={xScale(s.innerCiHigh)}
                              y1={cy}
                              y2={cy}
                              stroke={color}
                              strokeWidth={4.5}
                              strokeOpacity={0.55}
                              strokeLinecap="round"
                            />
                          )}
                        <circle
                          cx={xMean}
                          cy={cy}
                          r={3.5}
                          fill={color}
                          stroke="#ffffff"
                          strokeWidth={1}
                        />
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        )}

        {activeRow && activeRowIndex >= 0 && (
          <div
            role="tooltip"
            style={{
              top: `${Math.min(
                82,
                Math.max(
                  8,
                  ((topPad + (activeRowIndex + 0.5) * rowHeight) / totalHeight) *
                    100,
                ),
              )}%`,
            }}
            className="pb:pointer-events-none pb:absolute pb:right-3 pb:z-20 pb:w-64 pb:-translate-y-1/2 pb:rounded-xl pb:border pb:border-slate-200 pb:bg-slate-900/95 pb:p-3 pb:text-xs pb:text-white pb:shadow-lg"
          >
            <div className="pb:mb-1.5 pb:font-semibold">{activeRow.label}</div>
            <div className="pb:space-y-1">
              {activeRow.series.map((s) => {
                const meta = metaById[s.seriesId];
                return (
                  <div
                    key={s.seriesId}
                    className="pb:flex pb:items-center pb:justify-between pb:gap-2 pb:text-[11px]"
                  >
                    <span className="pb:inline-flex pb:items-center pb:gap-1.5">
                      <span
                        className="pb:inline-block pb:h-2 pb:w-2 pb:rounded-full"
                        style={{ backgroundColor: meta?.color ?? "#5fc7cc" }}
                      />
                      <span>
                        {meta?.label ?? s.seriesId}
                        {s.n !== undefined ? ` (n=${s.n})` : ""}
                      </span>
                    </span>
                    <span className="pb:font-mono pb:text-slate-200">
                      {s.mean >= 0 ? "+" : ""}
                      {s.mean.toFixed(2)} [{s.ciLow.toFixed(2)},{" "}
                      {s.ciHigh.toFixed(2)}]
                    </span>
                  </div>
                );
              })}
            </div>
            {activeRow.significantDiff && (
              <div className="pb:mt-2 pb:border-t pb:border-slate-700 pb:pt-1.5 pb:text-[11px] pb:text-amber-300">
                {activeRow.diffNote ?? significantDiffLabel}
              </div>
            )}
          </div>
        )}
      </div>
    </ChartContainer>
  );
}
