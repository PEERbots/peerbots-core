import { useMemo, useState } from "react";
import { scaleLinear } from "d3-scale";
import clsx from "clsx";
import {
  CHART_PALETTES,
  ChartContainer,
  ChartLegend,
  type ChartConfig,
} from "./ChartConfig";

export type LikertMetric = "percent" | "count";
export type LikertNeutralLayout = "split" | "separate";
export type LikertSortMode = "original" | "positive" | "net";

export interface LikertSeriesEntry {
  /** Optional sub-series identifier (e.g. "original" | "replication"). */
  seriesId: string;
  /** Short label shown beside the sub-bar (e.g. "Original", "Replication"). */
  seriesLabel: string;
  /** Response counts ordered from lowest rating (1) to highest rating (5 or 7). */
  counts: number[];
}

export interface DivergingLikertRow {
  /** Unique identifier for this condition/item row. */
  id: string;
  /** Display label on the left axis (e.g. "Baseline", "No mouth"). */
  label: string;
  /**
   * Either a single series' counts `[n1, n2, n3, n4, n5]` OR multiple paired
   * sub-series (e.g. Original + Replication) stacked inside the same row.
   */
  counts?: number[];
  series?: LikertSeriesEntry[];
}

export interface DivergingLikertChartProps {
  /** Rows to render. */
  data: DivergingLikertRow[];
  /** Accessible description of the chart. */
  alt: string;
  /** Optional chart title. */
  title?: string;
  /** Optional subtitle (e.g. "1 = Unfriendly / 5 = Friendly"). */
  subtitle?: string;
  /** Labels for each rating level (length 5 or 7). Defaults to Rating 1..N. */
  ratingLabels?: string[];
  /** Left endpoint anchor label (e.g. "Unfriendly"). */
  leftAnchor?: string;
  /** Right endpoint anchor label (e.g. "Friendly"). */
  rightAnchor?: string;
  /** Custom colors per rating level. Defaults to colorblind-safe diverging palette. */
  colors?: readonly string[];
  /** Optional decoupled ChartConfig for CSS variable theming. */
  config?: ChartConfig;
  /** Initial metric mode (default: "percent" per Robbins & Heiberger best practices). */
  defaultMetric?: LikertMetric;
  /** Initial neutral midpoint layout (default: "split"). */
  defaultNeutralLayout?: LikertNeutralLayout;
  /** Initial row sort order (default: "original"). */
  defaultSort?: LikertSortMode;
  /** Show interactive toolbar controls for metric, neutral layout, and sorting (default: true). */
  showControls?: boolean;
  /** External row ID to highlight (for linked cross-figure brushing). */
  highlightedRowId?: string | null;
  /** External row ID currently selected. */
  selectedRowId?: string | null;
  /** Hover callback for linked highlighting. */
  onRowHover?: (rowId: string | null) => void;
  /** Click callback for selecting a condition row. */
  onRowSelect?: (rowId: string) => void;
  /** Optional footer note (e.g. sample sizes). */
  footer?: string;
  className?: string;
}

interface NormalizedSeries {
  seriesId: string;
  seriesLabel: string;
  counts: number[];
  total: number;
  percents: number[];
  negTotal: number;
  neutralVal: number;
  posTotal: number;
  netScore: number;
}

function normalizeRowSeries(row: DivergingLikertRow): NormalizedSeries[] {
  const entries: LikertSeriesEntry[] =
    row.series && row.series.length > 0
      ? row.series
      : [{ seriesId: "default", seriesLabel: "", counts: row.counts ?? [] }];

  return entries.map((entry) => {
    const total = entry.counts.reduce((sum, n) => sum + n, 0);
    const midIdx = Math.floor(entry.counts.length / 2);
    const hasOddMid = entry.counts.length % 2 === 1;
    const percents = entry.counts.map((n) => (total > 0 ? (n / total) * 100 : 0));

    let neg = 0;
    let pos = 0;
    for (let i = 0; i < percents.length; i++) {
      if (i < midIdx) neg += percents[i];
      else if (!hasOddMid || i > midIdx) pos += percents[i];
    }
    const neutral = hasOddMid ? (percents[midIdx] ?? 0) : 0;

    return {
      seriesId: entry.seriesId,
      seriesLabel: entry.seriesLabel,
      counts: entry.counts,
      total,
      percents,
      negTotal: neg,
      neutralVal: neutral,
      posTotal: pos,
      netScore: pos - neg,
    };
  });
}

/**
 * Best-practice ordinal Likert diverging stacked bar chart.
 *
 * Defaults to 100% normalized percentages so groups with unequal sample sizes
 * (e.g., Original N=50 vs. Replication N=68) compare without length distortion,
 * while exposing interactive toggles for `% vs. Counts`, `Split vs. Separate Neutral`,
 * and row sorting.
 */
export function DivergingLikertChart({
  data,
  alt,
  title,
  subtitle,
  ratingLabels,
  leftAnchor,
  rightAnchor,
  colors,
  config,
  defaultMetric = "percent",
  defaultNeutralLayout = "split",
  defaultSort = "original",
  showControls = true,
  highlightedRowId,
  selectedRowId,
  onRowHover,
  onRowSelect,
  footer,
  className,
}: DivergingLikertChartProps) {
  const [metric, setMetric] = useState<LikertMetric>(defaultMetric);
  const [neutralLayout, setNeutralLayout] =
    useState<LikertNeutralLayout>(defaultNeutralLayout);
  const [sortMode, setSortMode] = useState<LikertSortMode>(defaultSort);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const levelCount = useMemo(() => {
    for (const row of data) {
      if (row.series?.[0]?.counts?.length) return row.series[0].counts.length;
      if (row.counts?.length) return row.counts.length;
    }
    return 5;
  }, [data]);

  const palette = useMemo(() => {
    if (colors && colors.length >= levelCount) return colors;
    return levelCount === 7 ? CHART_PALETTES.likert7 : CHART_PALETTES.likert5;
  }, [colors, levelCount]);

  const labels = useMemo(() => {
    if (ratingLabels && ratingLabels.length === levelCount) return ratingLabels;
    return Array.from({ length: levelCount }, (_, i) => {
      if (i === 0 && leftAnchor) return `1 (${leftAnchor})`;
      if (i === levelCount - 1 && rightAnchor) return `${levelCount} (${rightAnchor})`;
      return `Rating ${i + 1}`;
    });
  }, [ratingLabels, levelCount, leftAnchor, rightAnchor]);

  const normalizedRows = useMemo(() => {
    const mapped = data.map((row, idx) => {
      const series = normalizeRowSeries(row);
      const primary = series[series.length - 1] ?? series[0];
      return {
        row,
        originalIndex: idx,
        series,
        sortPos: primary ? primary.posTotal : 0,
        sortNet: primary ? primary.netScore : 0,
      };
    });

    if (sortMode === "positive") {
      return [...mapped].sort((a, b) => b.sortPos - a.sortPos);
    }
    if (sortMode === "net") {
      return [...mapped].sort((a, b) => b.sortNet - a.sortNet);
    }
    return mapped;
  }, [data, sortMode]);

  if (data.length === 0) return null;

  const hasOddMid = levelCount % 2 === 1;
  const midIdx = Math.floor(levelCount / 2);
  const hasMultipleSeries = normalizedRows.some((r) => r.series.length > 1);

  // Compute symmetric diverging domain using d3-scale
  let maxHalfExtent = metric === "percent" ? 100 : 10;
  let maxNeutralSeparate = metric === "percent" ? 100 : 10;
  if (metric === "count") {
    let maxSide = 1;
    let maxNeut = 1;
    for (const r of normalizedRows) {
      for (const s of r.series) {
        const negC = s.counts.slice(0, midIdx).reduce((a, b) => a + b, 0);
        const neutC = hasOddMid ? (s.counts[midIdx] ?? 0) : 0;
        const posC = s.counts
          .slice(hasOddMid ? midIdx + 1 : midIdx)
          .reduce((a, b) => a + b, 0);
        const leftExt = negC + (neutralLayout === "split" ? neutC / 2 : 0);
        const rightExt = posC + (neutralLayout === "split" ? neutC / 2 : 0);
        maxSide = Math.max(maxSide, leftExt, rightExt);
        maxNeut = Math.max(maxNeut, neutC);
      }
    }
    maxHalfExtent = Math.ceil(maxSide / 10) * 10 || 10;
    maxNeutralSeparate = Math.ceil(maxNeut / 10) * 10 || 10;
  } else {
    let maxSide = 50;
    let maxNeut = 20;
    for (const r of normalizedRows) {
      for (const s of r.series) {
        const leftExt =
          s.negTotal + (neutralLayout === "split" ? s.neutralVal / 2 : 0);
        const rightExt =
          s.posTotal + (neutralLayout === "split" ? s.neutralVal / 2 : 0);
        maxSide = Math.max(maxSide, leftExt, rightExt);
        maxNeut = Math.max(maxNeut, s.neutralVal);
      }
    }
    maxHalfExtent = Math.min(100, Math.ceil(maxSide / 20) * 20);
    maxNeutralSeparate = Math.min(100, Math.ceil(maxNeut / 20) * 20);
  }

  const labelColWidth = hasMultipleSeries ? 168 : 124;
  const chartPlotWidth = neutralLayout === "separate" && hasOddMid ? 420 : 500;
  const neutralColWidth = neutralLayout === "separate" && hasOddMid ? 90 : 0;
  const rightPad = 18;
  const totalWidth =
    labelColWidth + chartPlotWidth + (neutralColWidth > 0 ? neutralColWidth + 20 : 0) + rightPad;

  const subBarHeight = hasMultipleSeries ? 12 : 18;
  const subBarGap = hasMultipleSeries ? 3 : 0;
  const rowPadY = 6;
  const topAxisHeight = 28;
  const bottomAxisHeight = 26;

  const rowLayouts = normalizedRows.map((item) => {
    const innerH =
      item.series.length * subBarHeight +
      Math.max(0, item.series.length - 1) * subBarGap;
    return { item, height: innerH + rowPadY * 2 };
  });

  let cursorY = topAxisHeight;
  const positionedRows = rowLayouts.map((rl) => {
    const y = cursorY;
    cursorY += rl.height;
    return { ...rl, y };
  });
  const totalHeight = cursorY + bottomAxisHeight;

  const xScale = scaleLinear()
    .domain([-maxHalfExtent, maxHalfExtent])
    .range([labelColWidth, labelColWidth + chartPlotWidth]);

  const neutralScale = scaleLinear()
    .domain([0, maxNeutralSeparate])
    .range([0, neutralColWidth]);

  const zeroX = xScale(0);
  const ticks = xScale.ticks(5);
  const neutralColStart = labelColWidth + chartPlotWidth + 20;

  const legendItems = labels.map((lbl, idx) => ({
    key: `rating-${idx + 1}`,
    label: lbl,
    color: palette[idx],
    shape: "swatch" as const,
  }));

  const toolbar = showControls ? (
    <div className="pb:flex pb:flex-wrap pb:items-center pb:gap-2 pb:text-xs">
      <div
        role="group"
        aria-label="Metric display mode"
        className="pb:inline-flex pb:rounded-lg pb:border pb:border-slate-200 pb:bg-slate-50 pb:p-0.5"
      >
        <button
          type="button"
          onClick={() => setMetric("percent")}
          aria-pressed={metric === "percent"}
          className={clsx(
            "pb:cursor-pointer pb:rounded-md pb:px-2 pb:py-1 pb:font-medium pb:transition-colors",
            metric === "percent"
              ? "pb:bg-white pb:text-slate-900 pb:shadow-xs"
              : "pb:text-slate-600 hover:pb:text-slate-900",
          )}
        >
          % Share
        </button>
        <button
          type="button"
          onClick={() => setMetric("count")}
          aria-pressed={metric === "count"}
          className={clsx(
            "pb:cursor-pointer pb:rounded-md pb:px-2 pb:py-1 pb:font-medium pb:transition-colors",
            metric === "count"
              ? "pb:bg-white pb:text-slate-900 pb:shadow-xs"
              : "pb:text-slate-600 hover:pb:text-slate-900",
          )}
        >
          Counts (n)
        </button>
      </div>

      {hasOddMid && (
        <div
          role="group"
          aria-label="Neutral category layout"
          className="pb:inline-flex pb:rounded-lg pb:border pb:border-slate-200 pb:bg-slate-50 pb:p-0.5"
        >
          <button
            type="button"
            onClick={() => setNeutralLayout("split")}
            aria-pressed={neutralLayout === "split"}
            className={clsx(
              "pb:cursor-pointer pb:rounded-md pb:px-2 pb:py-1 pb:font-medium pb:transition-colors",
              neutralLayout === "split"
                ? "pb:bg-white pb:text-slate-900 pb:shadow-xs"
                : "pb:text-slate-600 hover:pb:text-slate-900",
            )}
          >
            Split Neutral
          </button>
          <button
            type="button"
            onClick={() => setNeutralLayout("separate")}
            aria-pressed={neutralLayout === "separate"}
            className={clsx(
              "pb:cursor-pointer pb:rounded-md pb:px-2 pb:py-1 pb:font-medium pb:transition-colors",
              neutralLayout === "separate"
                ? "pb:bg-white pb:text-slate-900 pb:shadow-xs"
                : "pb:text-slate-600 hover:pb:text-slate-900",
            )}
          >
            Separate Neutral
          </button>
        </div>
      )}

      <label className="pb:inline-flex pb:items-center pb:gap-1.5 pb:text-slate-600">
        <span className="pb:sr-only">Sort rows</span>
        <select
          aria-label="Sort rows"
          value={sortMode}
          onChange={(e) => setSortMode(e.target.value as LikertSortMode)}
          className="pb:cursor-pointer pb:rounded-lg pb:border pb:border-slate-200 pb:bg-white pb:px-2 pb:py-1 pb:text-xs pb:font-medium pb:text-slate-700"
        >
          <option value="original">Order: Original</option>
          <option value="positive">Sort: % Positive</option>
          <option value="net">Sort: Net Score</option>
        </select>
      </label>
    </div>
  ) : undefined;

  const activeTooltip = (() => {
    if (!hoveredKey) return null;
    for (const { item, y } of positionedRows) {
      for (let sIdx = 0; sIdx < item.series.length; sIdx++) {
        const s = item.series[sIdx];
        if (`${item.row.id}::${s.seriesId}` === hoveredKey) {
          const barY = y + rowPadY + sIdx * (subBarHeight + subBarGap);
          return {
            rowLabel: item.row.label,
            series: s,
            yPct: ((barY + subBarHeight / 2) / totalHeight) * 100,
          };
        }
      }
    }
    return null;
  })();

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
        <svg
          viewBox={`0 0 ${totalWidth} ${totalHeight}`}
          className="pb:block pb:h-auto pb:w-full pb:min-w-[540px]"
          role="img"
          aria-label={alt}
        >
          {/* Anchor labels at top */}
          {leftAnchor && (
            <text
              x={zeroX - 10}
              y={16}
              textAnchor="end"
              className="pb:fill-slate-500 pb:text-[10px] pb:font-semibold"
            >
              ← {leftAnchor}
            </text>
          )}
          {rightAnchor && (
            <text
              x={zeroX + 10}
              y={16}
              textAnchor="start"
              className="pb:fill-slate-500 pb:text-[10px] pb:font-semibold"
            >
              {rightAnchor} →
            </text>
          )}
          {neutralColWidth > 0 && (
            <text
              x={neutralColStart + neutralColWidth / 2}
              y={16}
              textAnchor="middle"
              className="pb:fill-slate-500 pb:text-[10px] pb:font-semibold"
            >
              Neutral
            </text>
          )}

          {/* Grid lines */}
          {ticks.map((t) => {
            const tx = xScale(t);
            const isZero = t === 0;
            return (
              <g key={`tick-${t}`}>
                <line
                  x1={tx}
                  x2={tx}
                  y1={topAxisHeight - 4}
                  y2={cursorY}
                  stroke={isZero ? "#475569" : "#e2e8f0"}
                  strokeWidth={isZero ? 1.25 : 1}
                  strokeDasharray={isZero ? undefined : "3 3"}
                />
                <text
                  x={tx}
                  y={cursorY + 16}
                  textAnchor="middle"
                  className="pb:fill-slate-500 pb:text-[10px]"
                >
                  {metric === "percent" ? `${Math.abs(t)}%` : Math.abs(t)}
                </text>
              </g>
            );
          })}

          {neutralColWidth > 0 && (
            <g>
              <line
                x1={neutralColStart}
                x2={neutralColStart}
                y1={topAxisHeight - 4}
                y2={cursorY}
                stroke="#cbd5e1"
                strokeWidth={1}
              />
              <text
                x={neutralColStart}
                y={cursorY + 16}
                textAnchor="start"
                className="pb:fill-slate-500 pb:text-[10px]"
              >
                0
              </text>
              <text
                x={neutralColStart + neutralColWidth}
                y={cursorY + 16}
                textAnchor="end"
                className="pb:fill-slate-500 pb:text-[10px]"
              >
                {metric === "percent"
                  ? `${maxNeutralSeparate}%`
                  : maxNeutralSeparate}
              </text>
            </g>
          )}

          {/* Data rows */}
          {positionedRows.map(({ item, y, height }) => {
            const isHighlighted =
              highlightedRowId === item.row.id || selectedRowId === item.row.id;
            const isDimmed =
              Boolean(highlightedRowId || selectedRowId) && !isHighlighted;

            return (
              <g
                key={item.row.id}
                className={clsx(
                  "pb:transition-opacity",
                  onRowSelect && "pb:cursor-pointer",
                )}
                style={{ opacity: isDimmed ? 0.35 : 1 }}
                onMouseEnter={() => onRowHover?.(item.row.id)}
                onMouseLeave={() => {
                  onRowHover?.(null);
                  setHoveredKey(null);
                }}
                onClick={() => onRowSelect?.(item.row.id)}
              >
                {/* Row hover/selection band */}
                <rect
                  x={0}
                  y={y}
                  width={totalWidth}
                  height={height}
                  rx={6}
                  fill={
                    selectedRowId === item.row.id
                      ? "rgba(95, 199, 204, 0.16)"
                      : isHighlighted
                        ? "rgba(15, 118, 110, 0.08)"
                        : "transparent"
                  }
                />

                {/* Row condition label */}
                <text
                  x={hasMultipleSeries ? labelColWidth - 58 : labelColWidth - 10}
                  y={y + height / 2 + 3.5}
                  textAnchor="end"
                  className={clsx(
                    "pb:text-[11px]",
                    isHighlighted
                      ? "pb:fill-slate-900 pb:font-bold"
                      : "pb:fill-slate-700 pb:font-medium",
                  )}
                >
                  {item.row.label}
                </text>

                {/* Sub-series bars */}
                {item.series.map((s, sIdx) => {
                  const barY = y + rowPadY + sIdx * (subBarHeight + subBarGap);
                  const values = metric === "percent" ? s.percents : s.counts;
                  const neutVal = hasOddMid ? (values[midIdx] ?? 0) : 0;

                  // Compute negative segments (right-to-left from zero or -neut/2)
                  const leftSegments: Array<{
                    levelIdx: number;
                    x1: number;
                    x2: number;
                  }> = [];
                  let negCursor =
                    hasOddMid && neutralLayout === "split" ? -neutVal / 2 : 0;
                  if (hasOddMid && neutralLayout === "split" && neutVal > 0) {
                    leftSegments.push({
                      levelIdx: midIdx,
                      x1: xScale(-neutVal / 2),
                      x2: xScale(neutVal / 2),
                    });
                  }
                  for (let i = midIdx - 1; i >= 0; i--) {
                    const v = values[i] ?? 0;
                    if (v > 0) {
                      leftSegments.push({
                        levelIdx: i,
                        x1: xScale(negCursor - v),
                        x2: xScale(negCursor),
                      });
                      negCursor -= v;
                    }
                  }

                  // Positive segments (left-to-right from zero or +neut/2)
                  const rightSegments: Array<{
                    levelIdx: number;
                    x1: number;
                    x2: number;
                  }> = [];
                  let posCursor =
                    hasOddMid && neutralLayout === "split" ? neutVal / 2 : 0;
                  for (
                    let i = hasOddMid ? midIdx + 1 : midIdx;
                    i < values.length;
                    i++
                  ) {
                    const v = values[i] ?? 0;
                    if (v > 0) {
                      rightSegments.push({
                        levelIdx: i,
                        x1: xScale(posCursor),
                        x2: xScale(posCursor + v),
                      });
                      posCursor += v;
                    }
                  }

                  const hoverId = `${item.row.id}::${s.seriesId}`;

                  const ariaSummary = `${item.row.label}${s.seriesLabel ? ` (${s.seriesLabel})` : ""}: ${Math.round(s.posTotal)}% positive, ${Math.round(s.neutralVal)}% neutral, ${Math.round(s.negTotal)}% negative (N=${s.total})`;

                  return (
                    <g
                      key={hoverId}
                      tabIndex={0}
                      role="graphics-symbol"
                      aria-label={ariaSummary}
                      onMouseEnter={() => setHoveredKey(hoverId)}
                      onFocus={() => {
                        setHoveredKey(hoverId);
                        onRowHover?.(item.row.id);
                      }}
                      onBlur={() => {
                        setHoveredKey(null);
                        onRowHover?.(null);
                      }}
                      className="pb:outline-none"
                    >
                      {hasMultipleSeries && s.seriesLabel && (
                        <text
                          x={labelColWidth - 8}
                          y={barY + subBarHeight / 2 + 3}
                          textAnchor="end"
                          className="pb:fill-slate-400 pb:text-[9px]"
                        >
                          {s.seriesLabel}
                        </text>
                      )}

                      {[...leftSegments, ...rightSegments].map((seg) => (
                        <rect
                          key={`${hoverId}-${seg.levelIdx}`}
                          x={Math.min(seg.x1, seg.x2)}
                          y={barY}
                          width={Math.max(0, Math.abs(seg.x2 - seg.x1))}
                          height={subBarHeight}
                          fill={palette[seg.levelIdx]}
                          rx={1.5}
                        />
                      ))}

                      {neutralColWidth > 0 && neutVal > 0 && (
                        <rect
                          x={neutralColStart}
                          y={barY}
                          width={neutralScale(neutVal)}
                          height={subBarHeight}
                          fill={palette[midIdx]}
                          rx={1.5}
                        />
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>

        {/* Accessible hover/focus tooltip */}
        {activeTooltip && (
          <div
            role="tooltip"
            style={{
              top: `${Math.min(82, Math.max(4, activeTooltip.yPct))}%`,
            }}
            className="pb:pointer-events-none pb:absolute pb:right-3 pb:z-20 pb:w-56 pb:-translate-y-1/2 pb:rounded-xl pb:border pb:border-slate-200 pb:bg-slate-900/95 pb:p-3 pb:text-xs pb:text-white pb:shadow-lg"
          >
            <div className="pb:font-semibold">
              {activeTooltip.rowLabel}
              {activeTooltip.series.seriesLabel
                ? ` · ${activeTooltip.series.seriesLabel}`
                : ""}
            </div>
            <div className="pb:mb-1.5 pb:text-[11px] pb:text-slate-300">
              N = {activeTooltip.series.total} · Net{" "}
              {activeTooltip.series.netScore >= 0 ? "+" : ""}
              {activeTooltip.series.netScore.toFixed(1)}%
            </div>
            <div className="pb:space-y-1">
              {activeTooltip.series.counts.map((count, idx) => (
                <div
                  key={idx}
                  className="pb:flex pb:items-center pb:justify-between pb:gap-2 pb:text-[11px]"
                >
                  <span className="pb:inline-flex pb:items-center pb:gap-1.5">
                    <span
                      className="pb:inline-block pb:h-2 pb:w-2 pb:rounded-xs"
                      style={{ backgroundColor: palette[idx] }}
                    />
                    <span>{labels[idx]}</span>
                  </span>
                  <span className="pb:font-mono pb:text-slate-200">
                    {activeTooltip!.series.percents[idx].toFixed(0)}% ({count})
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ChartContainer>
  );
}
