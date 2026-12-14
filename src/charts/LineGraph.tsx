import { useState } from "react";
import { scaleLinear } from "d3-scale";
import { cn } from "../ui/utils";

export interface LineGraphPoint {
  x: number;
  y: number;
  /** Optional lower uncertainty bound (e.g. 95% CI low) for shaded error ribbon. */
  yLow?: number;
  /** Optional upper uncertainty bound (e.g. 95% CI high) for shaded error ribbon. */
  yHigh?: number;
}

export interface LineGraphHighlightPoint extends LineGraphPoint {
  color?: string;
  label?: string;
}

export interface LineGraphProps {
  data: LineGraphPoint[];
  highlightPoints?: LineGraphHighlightPoint[];
  /** Accessible description for screen readers (default: "Line graph"). */
  alt?: string;
  minX?: number;
  maxX?: number;
  minY?: number;
  maxY?: number;
  width?: number | string;
  height?: number;
  strokeColor?: string;
  strokeWidth?: number;
  fillColor?: string;
  /** Optional color for the uncertainty ribbon when `yLow`/`yHigh` are present. */
  bandColor?: string;
  showGrid?: boolean;
  showAxisLabels?: boolean;
  xUnit?: string;
  yUnit?: string;
  padding?: number;
  className?: string;
}

/**
 * Accessible SVG line graph powered by `d3-scale`, supporting area fill,
 * optional shaded uncertainty ribbons (`yLow` / `yHigh`), and keyboard-focusable
 * highlight points with interactive tooltips.
 */
export function LineGraph({
  data = [],
  highlightPoints = [],
  alt = "Line graph",
  minX,
  maxX,
  minY = 0,
  maxY,
  width = "100%",
  height = 200,
  strokeColor = "#0f766e",
  strokeWidth = 2,
  fillColor,
  bandColor,
  showGrid = true,
  showAxisLabels = true,
  xUnit = "ms",
  yUnit = "",
  padding = 28,
  className,
}: LineGraphProps) {
  const [focusedPoint, setFocusedPoint] =
    useState<LineGraphHighlightPoint | null>(null);

  const svgWidth = typeof width === "number" ? width : 800;
  const svgHeight = height;
  const hasData = data && data.length > 0;

  const calculatedMinX =
    minX ?? (hasData ? Math.min(...data.map((d) => d.x)) : 0);
  const calculatedMaxX =
    maxX ?? (hasData ? Math.max(...data.map((d) => d.x)) : 1000);

  const allYValues = hasData
    ? data.flatMap((d) =>
        [d.y, d.yLow, d.yHigh].filter((v): v is number => v !== undefined),
      )
    : [0, 1];
  const calculatedMinY = minY ?? Math.min(...allYValues);
  const calculatedMaxY = maxY ?? Math.max(...allYValues, calculatedMinY + 0.001);

  const xScale = scaleLinear()
    .domain([calculatedMinX, Math.max(calculatedMaxX, calculatedMinX + 1)])
    .range([padding, svgWidth - padding]);

  const yScale = scaleLinear()
    .domain([calculatedMinY, Math.max(calculatedMaxY, calculatedMinY + 0.001)])
    .range([svgHeight - padding, padding]);

  const pathData = hasData
    ? data
        .map(
          (p, i) =>
            `${i === 0 ? "M" : "L"} ${xScale(p.x).toFixed(2)} ${yScale(p.y).toFixed(2)}`,
        )
        .join(" ")
    : `M ${padding} ${yScale(calculatedMinY)} L ${svgWidth - padding} ${yScale(calculatedMinY)}`;

  const fillPathData =
    hasData && fillColor
      ? `${pathData} L ${xScale(data[data.length - 1].x).toFixed(2)} ${yScale(calculatedMinY).toFixed(2)} L ${xScale(data[0].x).toFixed(2)} ${yScale(calculatedMinY).toFixed(2)} Z`
      : undefined;

  const hasBand =
    hasData && data.every((d) => d.yLow !== undefined && d.yHigh !== undefined);
  const bandPolygon = hasBand
    ? [
        ...data.map(
          (d) => `${xScale(d.x).toFixed(2)},${yScale(d.yHigh!).toFixed(2)}`,
        ),
        ...[...data]
          .reverse()
          .map(
            (d) => `${xScale(d.x).toFixed(2)},${yScale(d.yLow!).toFixed(2)}`,
          ),
      ].join(" ")
    : undefined;

  return (
    <div
      role="region"
      aria-label={alt}
      className={cn("pb:relative pb:w-full pb:overflow-x-auto", className)}
    >
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        role="img"
        aria-label={alt}
        className="pb:h-auto pb:w-full pb:rounded-xl pb:border pb:border-slate-200 pb:bg-white"
        style={{ minWidth: typeof width === "number" ? `${width}px` : "300px" }}
      >
        {showGrid && (
          <>
            <line
              x1={padding}
              y1={svgHeight - padding}
              x2={svgWidth - padding}
              y2={svgHeight - padding}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
            <line
              x1={padding}
              y1={padding}
              x2={padding}
              y2={svgHeight - padding}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
            <line
              x1={padding}
              y1={yScale((calculatedMinY + calculatedMaxY) / 2)}
              x2={svgWidth - padding}
              y2={yScale((calculatedMinY + calculatedMaxY) / 2)}
              stroke="#f1f5f9"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
          </>
        )}

        {bandPolygon && (
          <polygon
            points={bandPolygon}
            fill={bandColor ?? strokeColor}
            fillOpacity={0.16}
          />
        )}

        {fillPathData && (
          <path d={fillPathData} fill={fillColor} opacity={0.25} />
        )}

        <path
          d={pathData}
          fill="none"
          stroke={strokeColor}
          strokeWidth={hasData ? strokeWidth : 1}
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {highlightPoints?.map((p, i) => {
          const isActive = focusedPoint === p;
          const desc =
            p.label ??
            `x = ${p.x}${xUnit}, y = ${p.y.toFixed(2)}${yUnit}`;
          return (
            <circle
              key={i}
              cx={xScale(p.x)}
              cy={yScale(p.y)}
              r={isActive ? 5 : 3.5}
              fill={p.color ?? "#e86e8a"}
              stroke="#ffffff"
              strokeWidth={1.25}
              tabIndex={0}
              role="graphics-symbol"
              aria-label={desc}
              className="pb:cursor-pointer pb:outline-none pb:transition-all"
              onMouseEnter={() => setFocusedPoint(p)}
              onMouseLeave={() => setFocusedPoint(null)}
              onFocus={() => setFocusedPoint(p)}
              onBlur={() => setFocusedPoint(null)}
            />
          );
        })}

        {showAxisLabels && (
          <>
            <text
              x={padding}
              y={svgHeight - 8}
              fontSize="10"
              fill="#64748b"
              textAnchor="start"
            >
              {calculatedMinX}
              {xUnit}
            </text>
            <text
              x={svgWidth - padding}
              y={svgHeight - 8}
              fontSize="10"
              fill="#64748b"
              textAnchor="end"
            >
              {calculatedMaxX}
              {xUnit}
            </text>
            <text
              x={6}
              y={padding + 4}
              fontSize="10"
              fill="#64748b"
              textAnchor="start"
            >
              {calculatedMaxY.toFixed(1)}
              {yUnit}
            </text>
            <text
              x={6}
              y={svgHeight - padding}
              fontSize="10"
              fill="#64748b"
              textAnchor="start"
            >
              {calculatedMinY.toFixed(1)}
              {yUnit}
            </text>
          </>
        )}
      </svg>

      {focusedPoint && (
        <div
          role="tooltip"
          className="pb:pointer-events-none pb:absolute pb:right-3 pb:top-3 pb:z-20 pb:rounded-lg pb:bg-slate-900/95 pb:px-2.5 pb:py-1.5 pb:text-xs pb:text-white pb:shadow-md"
        >
          {focusedPoint.label ??
            `${focusedPoint.x}${xUnit}: ${focusedPoint.y.toFixed(2)}${yUnit}`}
        </div>
      )}
    </div>
  );
}
