import { useMemo, useState } from "react";
import { scaleLinear } from "d3-scale";
import clsx from "clsx";
import {
  CHART_PALETTES,
  ChartContainer,
  ChartLegend,
  type ChartConfig,
} from "./ChartConfig";

export interface ScatterPlotPoint {
  id: string;
  /** X coordinate value. */
  x: number;
  /** Y coordinate value. */
  y: number;
  /** Short on-chart label (e.g. "NM", "CH"). */
  shortLabel?: string;
  /** Full human-readable name shown in tooltip. */
  label: string;
  /** Categorical group key (e.g. rating scale ID). */
  groupId: string;
  /** Optional condition ID for linked cross-figure highlighting. */
  conditionId?: string;
}

export interface ScatterPlotGroup {
  id: string;
  label: string;
  color?: string;
}

export interface ScatterPlotProps {
  data: ScatterPlotPoint[];
  groups: ScatterPlotGroup[];
  alt: string;
  title?: string;
  subtitle?: string;
  xLabel: string;
  yLabel: string;
  /** Explicit `[min, max]` for both axes. Auto-computed symmetrically when omitted. */
  domain?: [number, number];
  /** Draw a dashed `y = x` identity/agreement diagonal (default: false). */
  showIdentityLine?: boolean;
  /** Draw an OLS linear regression line with a 95% confidence ribbon (default: false). */
  showTrendLine?: boolean;
  /** Optional zoom region `[min, max]` exposed as a one-click "Zoom cluster" toggle. */
  zoomDomain?: [number, number];
  /** Optional correlation badge (e.g. "Pearson's r = .84"). */
  correlationLabel?: string;
  /** Show short point labels next to markers (default: false when > 40 points unless zoomed). */
  showPointLabels?: boolean;
  /** External conditionId to highlight (for linked cross-figure brushing). */
  highlightedConditionId?: string | null;
  selectedConditionId?: string | null;
  onPointHover?: (point: ScatterPlotPoint | null) => void;
  onPointSelect?: (point: ScatterPlotPoint) => void;
  config?: ChartConfig;
  footer?: string;
  className?: string;
}

function computeOlsRegression(points: ScatterPlotPoint[]) {
  const n = points.length;
  if (n < 3) return null;
  const meanX = points.reduce((s, p) => s + p.x, 0) / n;
  const meanY = points.reduce((s, p) => s + p.y, 0) / n;
  let sxx = 0;
  let sxy = 0;
  for (const p of points) {
    const dx = p.x - meanX;
    sxx += dx * dx;
    sxy += dx * (p.y - meanY);
  }
  if (sxx <= 1e-9) return null;
  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;
  let sse = 0;
  for (const p of points) {
    const resid = p.y - (intercept + slope * p.x);
    sse += resid * resid;
  }
  const sErr = Math.sqrt(sse / (n - 2));
  return { n, meanX, sxx, slope, intercept, sErr };
}

/**
 * Interactive correlation / agreement scatter plot with optional `y = x`
 * reference diagonal, OLS regression + 95% CI ribbon, interactive legend
 * filtering, label collision avoidance, and one-click cluster zoom.
 */
export function ScatterPlot({
  data,
  groups,
  alt,
  title,
  subtitle,
  xLabel,
  yLabel,
  domain,
  showIdentityLine = false,
  showTrendLine = false,
  zoomDomain,
  correlationLabel,
  showPointLabels,
  highlightedConditionId,
  selectedConditionId,
  onPointHover,
  onPointSelect,
  config,
  footer,
  className,
}: ScatterPlotProps) {
  const [hiddenGroups, setHiddenGroups] = useState<Set<string>>(new Set());
  const [isZoomed, setIsZoomed] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<ScatterPlotPoint | null>(
    null,
  );

  const groupMeta = useMemo(() => {
    return groups.map((g, idx) => ({
      ...g,
      color:
        g.color ??
        CHART_PALETTES.categorical[idx % CHART_PALETTES.categorical.length],
    }));
  }, [groups]);

  const colorByGroup = useMemo(
    () => Object.fromEntries(groupMeta.map((g) => [g.id, g.color])),
    [groupMeta],
  );
  const labelByGroup = useMemo(
    () => Object.fromEntries(groupMeta.map((g) => [g.id, g.label])),
    [groupMeta],
  );

  if (data.length === 0) return null;

  const autoDomain = useMemo<[number, number]>(() => {
    if (domain) return domain;
    let maxAbs = 0.5;
    for (const p of data) {
      maxAbs = Math.max(maxAbs, Math.abs(p.x), Math.abs(p.y));
    }
    const ceil = Math.ceil(maxAbs * 2) / 2;
    return [-ceil, ceil];
  }, [data, domain]);

  const activeDomain = isZoomed && zoomDomain ? zoomDomain : autoDomain;

  const width = 560;
  const height = 420;
  const pad = { top: 20, right: 24, bottom: 48, left: 54 };

  const xScale = scaleLinear()
    .domain(activeDomain)
    .range([pad.left, width - pad.right]);
  const yScale = scaleLinear()
    .domain(activeDomain)
    .range([height - pad.bottom, pad.top]);

  const xTicks = xScale.ticks(6);
  const yTicks = yScale.ticks(6);

  const toggleGroup = (groupId: string) => {
    setHiddenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  };

  const visiblePoints = data.filter(
    (p) =>
      !hiddenGroups.has(p.groupId) &&
      p.x >= activeDomain[0] &&
      p.x <= activeDomain[1] &&
      p.y >= activeDomain[0] &&
      p.y <= activeDomain[1],
  );

  const shouldShowLabels =
    showPointLabels ?? (isZoomed || visiblePoints.length <= 36);

  const toolbar = (
    <div className="pb:flex pb:flex-wrap pb:items-center pb:gap-2 pb:text-xs">
      {correlationLabel && (
        <span className="pb:rounded-full pb:bg-teal-50 pb:px-2.5 pb:py-1 pb:font-semibold pb:text-teal-900">
          {correlationLabel}
        </span>
      )}
      {zoomDomain && (
        <button
          type="button"
          onClick={() => setIsZoomed((z) => !z)}
          aria-pressed={isZoomed}
          className={clsx(
            "pb:cursor-pointer pb:rounded-lg pb:border pb:px-2.5 pb:py-1 pb:font-medium pb:transition-colors",
            isZoomed
              ? "pb:border-teal-600 pb:bg-teal-700 pb:text-white"
              : "pb:border-slate-200 pb:bg-white pb:text-slate-700 hover:pb:bg-slate-50",
          )}
        >
          {isZoomed ? "Reset Full View" : "Zoom Cluster"}
        </button>
      )}
    </div>
  );

  const legend = (
    <ChartLegend
      items={groupMeta.map((g) => ({
        key: g.id,
        label: g.label,
        color: g.color,
        shape: "dot",
        muted: hiddenGroups.has(g.id),
      }))}
      onToggle={toggleGroup}
    />
  );

  return (
    <ChartContainer
      alt={alt}
      title={title}
      subtitle={subtitle}
      toolbar={toolbar}
      legend={legend}
      footer={footer}
      config={config}
      className={className}
    >
      <div className="pb:relative pb:w-full pb:overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="pb:block pb:h-auto pb:w-full pb:max-w-[640px]"
          role="img"
          aria-label={alt}
        >
          {/* Zoom inset rectangle indicator when in full view */}
          {zoomDomain && !isZoomed && (
            <rect
              x={xScale(zoomDomain[0])}
              y={yScale(zoomDomain[1])}
              width={xScale(zoomDomain[1]) - xScale(zoomDomain[0])}
              height={yScale(zoomDomain[0]) - yScale(zoomDomain[1])}
              fill="rgba(148, 163, 184, 0.14)"
              stroke="#64748b"
              strokeWidth={1}
              strokeDasharray="4 3"
              rx={4}
            />
          )}

          {/* Grid & axes */}
          {xTicks.map((t) => {
            const tx = xScale(t);
            return (
              <g key={`x-${t}`}>
                <line
                  x1={tx}
                  x2={tx}
                  y1={pad.top}
                  y2={height - pad.bottom}
                  stroke={t === 0 ? "#cbd5e1" : "#f1f5f9"}
                  strokeWidth={t === 0 ? 1.25 : 1}
                />
                <text
                  x={tx}
                  y={height - pad.bottom + 16}
                  textAnchor="middle"
                  className="pb:fill-slate-500 pb:text-[10px]"
                >
                  {t}
                </text>
              </g>
            );
          })}

          {yTicks.map((t) => {
            const ty = yScale(t);
            return (
              <g key={`y-${t}`}>
                <line
                  x1={pad.left}
                  x2={width - pad.right}
                  y1={ty}
                  y2={ty}
                  stroke={t === 0 ? "#cbd5e1" : "#f1f5f9"}
                  strokeWidth={t === 0 ? 1.25 : 1}
                />
                <text
                  x={pad.left - 8}
                  y={ty + 3.5}
                  textAnchor="end"
                  className="pb:fill-slate-500 pb:text-[10px]"
                >
                  {t}
                </text>
              </g>
            );
          })}

          {/* Axes border */}
          <rect
            x={pad.left}
            y={pad.top}
            width={width - pad.left - pad.right}
            height={height - pad.top - pad.bottom}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth={1}
          />

          {/* y = x identity diagonal */}
          {showIdentityLine && (
            <line
              x1={xScale(activeDomain[0])}
              y1={yScale(activeDomain[0])}
              x2={xScale(activeDomain[1])}
              y2={yScale(activeDomain[1])}
              stroke="#64748b"
              strokeWidth={1.25}
              strokeDasharray="5 4"
            />
          )}

          {/* Optional OLS trend line + 95% confidence ribbon */}
          {showTrendLine &&
            (() => {
              const ols = computeOlsRegression(visiblePoints);
              if (!ols) return null;
              const steps = 24;
              const [dMin, dMax] = activeDomain;
              const upperPts: string[] = [];
              const lowerPts: string[] = [];
              for (let i = 0; i <= steps; i++) {
                const xv = dMin + (i / steps) * (dMax - dMin);
                const yHat = ols.intercept + ols.slope * xv;
                const se =
                  ols.sErr *
                  Math.sqrt(1 / ols.n + Math.pow(xv - ols.meanX, 2) / ols.sxx);
                const margin = 1.96 * se;
                const px = xScale(xv);
                upperPts.push(
                  `${px.toFixed(1)},${yScale(Math.max(dMin, Math.min(dMax, yHat + margin))).toFixed(1)}`,
                );
                lowerPts.unshift(
                  `${px.toFixed(1)},${yScale(Math.max(dMin, Math.min(dMax, yHat - margin))).toFixed(1)}`,
                );
              }
              const yStart = ols.intercept + ols.slope * dMin;
              const yEnd = ols.intercept + ols.slope * dMax;
              return (
                <g aria-hidden="true">
                  <polygon
                    points={[...upperPts, ...lowerPts].join(" ")}
                    fill="#0f766e"
                    fillOpacity={0.12}
                  />
                  <line
                    x1={xScale(dMin)}
                    y1={yScale(Math.max(dMin, Math.min(dMax, yStart)))}
                    x2={xScale(dMax)}
                    y2={yScale(Math.max(dMin, Math.min(dMax, yEnd)))}
                    stroke="#0f766e"
                    strokeWidth={1.75}
                  />
                </g>
              );
            })()}

          {/* Axis labels */}
          <text
            x={pad.left + (width - pad.left - pad.right) / 2}
            y={height - 10}
            textAnchor="middle"
            className="pb:fill-slate-700 pb:text-[11px] pb:font-semibold"
          >
            {xLabel}
          </text>
          <text
            x={16}
            y={pad.top + (height - pad.top - pad.bottom) / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${pad.top + (height - pad.top - pad.bottom) / 2})`}
            className="pb:fill-slate-700 pb:text-[11px] pb:font-semibold"
          >
            {yLabel}
          </text>

          {/* Data points with greedy label collision avoidance */}
          {(() => {
            const placedLabels: Array<{ x: number; y: number }> = [];
            return visiblePoints.map((pt) => {
              const cx = xScale(pt.x);
              const cy = yScale(pt.y);
              const color = colorByGroup[pt.groupId] ?? "#0f766e";
              const isLinkedMatch =
                Boolean(highlightedConditionId || selectedConditionId) &&
                (pt.conditionId === highlightedConditionId ||
                  pt.conditionId === selectedConditionId);
              const isDimmed =
                Boolean(highlightedConditionId || selectedConditionId) &&
                !isLinkedMatch;
              const isHovered = hoveredPoint?.id === pt.id;

              const wantsLabel =
                Boolean(pt.shortLabel) &&
                (shouldShowLabels || isLinkedMatch || isHovered);
              let canPlaceLabel = false;
              if (wantsLabel) {
                if (isLinkedMatch || isHovered) {
                  canPlaceLabel = true;
                } else {
                  const collides = placedLabels.some(
                    (b) => Math.abs(b.x - cx) < 22 && Math.abs(b.y - cy) < 12,
                  );
                  if (!collides) {
                    canPlaceLabel = true;
                    placedLabels.push({ x: cx, y: cy });
                  }
                }
              }

              return (
                <g
                  key={pt.id}
                  tabIndex={0}
                  role="graphics-symbol"
                  aria-label={`${pt.label} (${labelByGroup[pt.groupId] ?? pt.groupId}): x=${pt.x.toFixed(2)}, y=${pt.y.toFixed(2)}`}
                  style={{ opacity: isDimmed ? 0.2 : 1 }}
                  className={clsx(
                    "pb:outline-none pb:transition-opacity",
                    onPointSelect && "pb:cursor-pointer",
                  )}
                  onMouseEnter={() => {
                    setHoveredPoint(pt);
                    onPointHover?.(pt);
                  }}
                  onMouseLeave={() => {
                    setHoveredPoint(null);
                    onPointHover?.(null);
                  }}
                  onFocus={() => {
                    setHoveredPoint(pt);
                    onPointHover?.(pt);
                  }}
                  onBlur={() => {
                    setHoveredPoint(null);
                    onPointHover?.(null);
                  }}
                  onClick={() => onPointSelect?.(pt)}
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHovered || isLinkedMatch ? 5.5 : 3.5}
                    fill={color}
                    stroke={isHovered || isLinkedMatch ? "#0f172a" : "#ffffff"}
                    strokeWidth={isHovered || isLinkedMatch ? 1.5 : 0.8}
                  />
                  {canPlaceLabel && pt.shortLabel && (
                    <text
                      x={cx + 5}
                      y={cy - 4}
                      className="pb:pointer-events-none pb:fill-slate-700 pb:text-[9px] pb:font-semibold"
                    >
                      {pt.shortLabel}
                    </text>
                  )}
                </g>
              );
            });
          })()}
        </svg>

        {hoveredPoint && (
          <div
            role="tooltip"
            className="pb:pointer-events-none pb:absolute pb:right-3 pb:top-3 pb:z-20 pb:w-56 pb:rounded-xl pb:border pb:border-slate-200 pb:bg-slate-900/95 pb:p-3 pb:text-xs pb:text-white pb:shadow-lg"
          >
            <div className="pb:font-semibold">{hoveredPoint.label}</div>
            <div className="pb:mb-1.5 pb:text-[11px] pb:text-slate-300">
              {labelByGroup[hoveredPoint.groupId] ?? hoveredPoint.groupId}
            </div>
            <div className="pb:space-y-0.5 pb:font-mono pb:text-[11px]">
              <div>
                {xLabel}: {hoveredPoint.x >= 0 ? "+" : ""}
                {hoveredPoint.x.toFixed(2)}
              </div>
              <div>
                {yLabel}: {hoveredPoint.y >= 0 ? "+" : ""}
                {hoveredPoint.y.toFixed(2)}
              </div>
              <div className="pb:text-teal-300">
                Diff (y − x):{" "}
                {hoveredPoint.y - hoveredPoint.x >= 0 ? "+" : ""}
                {(hoveredPoint.y - hoveredPoint.x).toFixed(2)}
              </div>
            </div>
          </div>
        )}
      </div>
    </ChartContainer>
  );
}
