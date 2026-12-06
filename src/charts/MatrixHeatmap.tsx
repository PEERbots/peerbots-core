import { useState } from "react";
import { scaleLinear } from "d3-scale";
import clsx from "clsx";
import {
  CHART_PALETTES,
  ChartContainer,
  type ChartConfig,
} from "./ChartConfig";

export interface MatrixHeatmapCell {
  rowId: string;
  colId: string;
  /** Numeric value (e.g. selection share 0..100 or count). */
  value: number;
  /** Optional rank/highlight marker rendered inside the cell. */
  marker?: "primary" | "secondary";
  /** Optional extra note shown in tooltip. */
  note?: string;
}

export interface MatrixHeatmapAxisItem {
  id: string;
  label: string;
}

export interface MatrixHeatmapProps {
  rows: MatrixHeatmapAxisItem[];
  columns: MatrixHeatmapAxisItem[];
  cells: MatrixHeatmapCell[];
  alt: string;
  title?: string;
  subtitle?: string;
  /** Explicit `[min, max]` value domain. Defaults to `[0, max(cells)]`. */
  domain?: [number, number];
  /** Color stops for sequential interpolation. Defaults to `CHART_PALETTES.sequentialTeal`. */
  colorStops?: readonly string[];
  /** Format value in tooltip and ARIA label (default: `v => `${v.toFixed(1)}%``). */
  formatValue?: (value: number) => string;
  /** Compact formatter for inline cell labels when `showCellValues` is active. */
  formatCellValue?: (value: number) => string;
  /** Display numeric values directly inside each heatmap cell (default: false). */
  showCellValues?: boolean;
  /** Show an interactive toolbar toggle for inline cell values (default: true). */
  allowValueToggle?: boolean;
  /** Legend label for `marker="primary"` (e.g. "Top-suitability job"). */
  primaryMarkerLabel?: string;
  /** Legend label for `marker="secondary"` (e.g. "2nd place, near-tie"). */
  secondaryMarkerLabel?: string;
  /** Controlled hover/focus row ID (useful for synchronizing two heatmaps). */
  activeRowId?: string | null;
  /** Controlled hover/focus column ID. */
  activeColId?: string | null;
  /** Selected row ID (for linked paper-wide highlighting). */
  selectedRowId?: string | null;
  onCellHover?: (cell: { rowId: string; colId: string } | null) => void;
  onRowSelect?: (rowId: string) => void;
  config?: ChartConfig;
  footer?: string;
  className?: string;
}

/**
 * Interactive categorical matrix heatmap with sequential color interpolation,
 * optional rank/star badges, optional inline numeric values, and synchronized
 * row/column crosshair highlighting.
 */
export function MatrixHeatmap({
  rows,
  columns,
  cells,
  alt,
  title,
  subtitle,
  domain,
  colorStops = CHART_PALETTES.sequentialTeal,
  formatValue = (v) => `${v.toFixed(1)}%`,
  formatCellValue = (v) => `${Math.round(v)}`,
  showCellValues = false,
  allowValueToggle = true,
  primaryMarkerLabel = "Top-ranked",
  secondaryMarkerLabel = "Near-tie (2nd)",
  activeRowId,
  activeColId,
  selectedRowId,
  onCellHover,
  onRowSelect,
  config,
  footer,
  className,
}: MatrixHeatmapProps) {
  const [localHover, setLocalHover] = useState<{
    rowId: string;
    colId: string;
  } | null>(null);
  const [inlineValues, setInlineValues] = useState<boolean>(showCellValues);

  if (rows.length === 0 || columns.length === 0) return null;

  const cellMap = new Map<string, MatrixHeatmapCell>();
  let maxCellVal = 0;
  let hasPrimary = false;
  let hasSecondary = false;
  for (const c of cells) {
    cellMap.set(`${c.rowId}::${c.colId}`, c);
    if (c.value > maxCellVal) maxCellVal = c.value;
    if (c.marker === "primary") hasPrimary = true;
    if (c.marker === "secondary") hasSecondary = true;
  }

  const [dMin, dMax] = domain ?? [0, Math.max(maxCellVal, 1)];
  const stopDomain = colorStops.map(
    (_, idx) =>
      dMin + (idx / Math.max(1, colorStops.length - 1)) * (dMax - dMin),
  );
  const colorScale = scaleLinear<string>()
    .domain(stopDomain)
    .range([...colorStops])
    .clamp(true);

  const effRow = activeRowId ?? localHover?.rowId ?? null;
  const effCol = activeColId ?? localHover?.colId ?? null;

  const hoveredCell =
    effRow && effCol ? cellMap.get(`${effRow}::${effCol}`) ?? null : null;
  const hoveredRowLabel = effRow
    ? rows.find((r) => r.id === effRow)?.label
    : undefined;
  const hoveredColLabel = effCol
    ? columns.find((c) => c.id === effCol)?.label
    : undefined;

  const legend = (
    <div className="pb:flex pb:flex-wrap pb:items-center pb:gap-x-4 pb:gap-y-1.5 pb:text-xs pb:text-slate-600">
      <div className="pb:inline-flex pb:items-center pb:gap-2">
        <span>Low</span>
        <span
          className="pb:inline-block pb:h-2.5 pb:w-24 pb:rounded-full pb:border pb:border-slate-200"
          style={{
            background: `linear-gradient(90deg, ${colorStops.join(", ")})`,
          }}
          aria-hidden="true"
        />
        <span>High</span>
      </div>
      {hasPrimary && (
        <span className="pb:inline-flex pb:items-center pb:gap-1">
          <span className="pb:text-rose-500" aria-hidden="true">
            ★
          </span>
          <span>{primaryMarkerLabel}</span>
        </span>
      )}
      {hasSecondary && (
        <span className="pb:inline-flex pb:items-center pb:gap-1">
          <span className="pb:text-slate-400" aria-hidden="true">
            ★
          </span>
          <span>{secondaryMarkerLabel}</span>
        </span>
      )}
    </div>
  );

  const toolbar = allowValueToggle ? (
    <label className="pb:inline-flex pb:cursor-pointer pb:items-center pb:gap-1.5 pb:rounded-lg pb:border pb:border-slate-200 pb:bg-slate-50 pb:px-2.5 pb:py-1 pb:text-xs pb:font-medium pb:text-slate-700">
      <input
        type="checkbox"
        checked={inlineValues}
        onChange={(e) => setInlineValues(e.target.checked)}
        className="pb:accent-teal-700"
      />
      <span>Show values</span>
    </label>
  ) : undefined;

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
      <div className="pb:relative pb:overflow-x-auto">
        <table
          className="pb:w-full pb:border-collapse pb:text-xs"
          aria-label={alt}
        >
          <thead>
            <tr>
              <th
                scope="col"
                className="pb:w-28 pb:pb-2 pb:pr-2 pb:text-right pb:text-[11px] pb:font-semibold pb:text-slate-500"
              >
                Condition
              </th>
              {columns.map((col) => {
                const colActive = effCol === col.id;
                return (
                  <th
                    key={col.id}
                    scope="col"
                    className={clsx(
                      "pb:px-1 pb:pb-2 pb:text-center pb:text-[11px] pb:font-semibold pb:transition-colors",
                      colActive ? "pb:text-teal-800" : "pb:text-slate-600",
                    )}
                  >
                    <span className="pb:block pb:truncate">{col.label}</span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const isSelected = selectedRowId === row.id;
              const isRowActive = effRow === row.id || isSelected;
              const isDimmed =
                Boolean(selectedRowId) && selectedRowId !== row.id;

              return (
                <tr
                  key={row.id}
                  style={{ opacity: isDimmed ? 0.4 : 1 }}
                  className="pb:transition-opacity"
                >
                  <th
                    scope="row"
                    onClick={() => onRowSelect?.(row.id)}
                    className={clsx(
                      "pb:whitespace-nowrap pb:py-0.5 pb:pr-2.5 pb:text-right pb:text-[11px] pb:transition-colors",
                      onRowSelect && "pb:cursor-pointer hover:pb:text-teal-800",
                      isRowActive
                        ? "pb:font-bold pb:text-slate-900"
                        : "pb:font-medium pb:text-slate-700",
                    )}
                  >
                    {row.label}
                  </th>
                  {columns.map((col) => {
                    const cell = cellMap.get(`${row.id}::${col.id}`);
                    const val = cell?.value ?? 0;
                    const bg = colorScale(val);
                    const isExact = effRow === row.id && effCol === col.id;
                    const isCrosshair = effRow === row.id || effCol === col.id;
                    const normalized =
                      dMax > dMin ? (val - dMin) / (dMax - dMin) : 0;

                    return (
                      <td key={col.id} className="pb:p-0.5">
                        <button
                          type="button"
                          onMouseEnter={() => {
                            setLocalHover({ rowId: row.id, colId: col.id });
                            onCellHover?.({ rowId: row.id, colId: col.id });
                          }}
                          onMouseLeave={() => {
                            setLocalHover(null);
                            onCellHover?.(null);
                          }}
                          onFocus={() => {
                            setLocalHover({ rowId: row.id, colId: col.id });
                            onCellHover?.({ rowId: row.id, colId: col.id });
                          }}
                          onBlur={() => {
                            setLocalHover(null);
                            onCellHover?.(null);
                          }}
                          onClick={() => onRowSelect?.(row.id)}
                          aria-label={`${row.label}, ${col.label}: ${formatValue(val)}${cell?.marker === "primary" ? `, ${primaryMarkerLabel}` : cell?.marker === "secondary" ? `, ${secondaryMarkerLabel}` : ""}`}
                          style={{ backgroundColor: bg }}
                          className={clsx(
                            "pb:flex pb:h-6 pb:w-full pb:min-w-[28px] pb:cursor-pointer pb:items-center pb:justify-center pb:gap-0.5 pb:rounded-none pb:border pb:transition-transform",
                            isExact
                              ? "pb:scale-105 pb:border-slate-900 pb:ring-1 pb:ring-slate-900"
                              : isCrosshair
                                ? "pb:border-slate-400/80"
                                : "pb:border-white/70",
                          )}
                        >
                          {inlineValues && (
                            <span
                              className={clsx(
                                "pb:font-mono pb:text-[9px] pb:font-semibold pb:leading-none",
                                normalized > 0.55
                                  ? "pb:text-white"
                                  : "pb:text-slate-800",
                              )}
                              aria-hidden="true"
                            >
                              {formatCellValue(val)}
                            </span>
                          )}
                          {cell?.marker === "primary" && (
                            <span
                              className="pb:text-[10px] pb:leading-none pb:text-rose-500 pb:drop-shadow-xs"
                              aria-hidden="true"
                            >
                              ★
                            </span>
                          )}
                          {cell?.marker === "secondary" && (
                            <span
                              className={clsx(
                                "pb:text-[10px] pb:leading-none",
                                normalized > 0.55
                                  ? "pb:text-white"
                                  : "pb:text-slate-600",
                              )}
                              aria-hidden="true"
                            >
                              ★
                            </span>
                          )}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Compact status / tooltip bar */}
        <div className="pb:mt-2.5 pb:min-h-[22px] pb:text-xs pb:text-slate-600">
          {hoveredCell && hoveredRowLabel && hoveredColLabel ? (
            <div role="tooltip" className="pb:inline-flex pb:flex-wrap pb:items-center pb:gap-2">
              <span className="pb:font-semibold pb:text-slate-900">
                {hoveredRowLabel} × {hoveredColLabel}:
              </span>
              <span className="pb:font-mono pb:font-semibold pb:text-teal-800">
                {formatValue(hoveredCell.value)}
              </span>
              {hoveredCell.marker === "primary" && (
                <span className="pb:rounded-full pb:bg-rose-50 pb:px-2 pb:py-0.5 pb:text-[11px] pb:font-medium pb:text-rose-700">
                  ★ {primaryMarkerLabel}
                </span>
              )}
              {hoveredCell.marker === "secondary" && (
                <span className="pb:rounded-full pb:bg-slate-100 pb:px-2 pb:py-0.5 pb:text-[11px] pb:font-medium pb:text-slate-700">
                  ★ {secondaryMarkerLabel}
                </span>
              )}
              {hoveredCell.note && (
                <span className="pb:text-slate-500">{hoveredCell.note}</span>
              )}
            </div>
          ) : (
            <span className="pb:text-slate-400">
              Hover or focus any cell to inspect exact values.
            </span>
          )}
        </div>
      </div>
    </ChartContainer>
  );
}
