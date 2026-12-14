import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";

/**
 * Decoupled visual configuration for a chart series or rating level
 * (inspired by shadcn/ui's ChartConfig pattern).
 *
 * Keys map to CSS custom properties `--color-<key>` on `ChartContainer`,
 * allowing charts to reference `var(--color-<key>)` without hardcoding colors
 * into data rows.
 */
export interface ChartSeriesConfig {
  /** Human-readable series or category label. */
  label: string;
  /** CSS color value (hex, rgb, hsl, oklch, or var(...)). */
  color: string;
  /** Optional secondary description shown in legends or tooltips. */
  description?: string;
}

export type ChartConfig = Record<string, ChartSeriesConfig>;

/**
 * Colorblind-safe, WCAG-checked palettes harmonized with Peerbots brand tokens.
 */
export const CHART_PALETTES = {
  /** 5-point diverging Likert palette: Coral/Rose -> Neutral Slate -> Peerbots Teal/Indigo */
  likert5: ["#be3455", "#e88ca0", "#cbd5e1", "#5fc7cc", "#0f766e"] as const,
  /** 7-point diverging Likert palette */
  likert7: [
    "#9f1239",
    "#be3455",
    "#f0a3b3",
    "#cbd5e1",
    "#7dd3d8",
    "#2ca6ad",
    "#0f766e",
  ] as const,
  /** Two-study comparison palette (Original vs. Replication) */
  comparison: {
    primary: "#d95f02", // warm vermilion/orange (colorblind-safe)
    secondary: "#1f6feb", // crisp blue (colorblind-safe)
    highlightBg: "rgba(250, 204, 21, 0.24)",
    highlightBorder: "rgba(202, 138, 4, 0.55)",
  },
  /** Sequential blue-teal ramp for frequency/suitability heatmaps */
  sequentialTeal: ["#f1f5f9", "#d5eef0", "#8fd3d8", "#329ea6", "#0f5c63"] as const,
  /** Categorical palette for multi-scale scatter & box plots (Okabe-Ito inspired) */
  categorical: [
    "#0f766e", // dark teal
    "#d95f02", // vermilion
    "#2563eb", // cobalt
    "#e86e8a", // peerbots pink
    "#7c3aed", // violet
    "#b45309", // ochre
    "#0891b2", // cyan
  ] as const,
} as const;

export interface ChartContainerProps {
  /** Accessible label for the chart region (required for screen readers). */
  alt: string;
  /** Optional heading displayed at the top-left of the chart card. */
  title?: string;
  /** Optional subtitle or scale anchor summary (e.g. "(1) Unfriendly – (5) Friendly"). */
  subtitle?: string;
  /** Optional toolbar controls rendered in the top-right header area. */
  toolbar?: ReactNode;
  /** Optional legend rendered below the header or footer. */
  legend?: ReactNode;
  /** Optional footer note (sample size, statistical test caption, etc.). */
  footer?: ReactNode;
  /** Optional decoupled series/color config exposed as `--color-<key>` CSS variables. */
  config?: ChartConfig;
  /** Additional CSS classes for the outer card. */
  className?: string;
  children: ReactNode;
}

/**
 * Shared accessible frame for `@peerbots/core/charts` visualizations.
 * Injects `--color-<key>` CSS variables from `config` and provides a consistent
 * header, toolbar, legend, and footer layout.
 */
export function ChartContainer({
  alt,
  title,
  subtitle,
  toolbar,
  legend,
  footer,
  config,
  className,
  children,
}: ChartContainerProps) {
  const cssVars: Record<string, string> = {};
  if (config) {
    for (const [key, entry] of Object.entries(config)) {
      cssVars[`--color-${key}`] = entry.color;
    }
  }

  return (
    <div
      role="region"
      aria-label={alt}
      style={cssVars as CSSProperties}
      className={clsx(
        "pb:rounded-2xl pb:border pb:border-slate-200/90 pb:bg-white pb:p-4 pb:shadow-xs sm:pb:p-5",
        className,
      )}
    >
      {(title || subtitle || toolbar) && (
        <div className="pb:mb-3 pb:flex pb:flex-wrap pb:items-start pb:justify-between pb:gap-3">
          <div className="pb:min-w-0">
            {title && (
              <h3 className="pb:m-0 pb:text-sm pb:font-bold pb:tracking-tight pb:text-slate-900">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="pb:m-0 pb:mt-0.5 pb:text-xs pb:text-slate-500">
                {subtitle}
              </p>
            )}
          </div>
          {toolbar && (
            <div className="pb:flex pb:flex-wrap pb:items-center pb:gap-2">
              {toolbar}
            </div>
          )}
        </div>
      )}

      {legend && <div className="pb:mb-3">{legend}</div>}

      <div className="pb:relative pb:w-full">{children}</div>

      {footer && (
        <div className="pb:mt-3 pb:border-t pb:border-slate-100 pb:pt-2.5 pb:text-xs pb:text-slate-500">
          {footer}
        </div>
      )}
    </div>
  );
}

export interface ChartLegendItem {
  key: string;
  label: string;
  color: string;
  shape?: "swatch" | "dot" | "line";
  muted?: boolean;
}

export interface ChartLegendProps {
  items: ChartLegendItem[];
  onToggle?: (key: string) => void;
  className?: string;
}

/**
 * Compact horizontal legend with optional interactive click-to-filter support.
 */
export function ChartLegend({ items, onToggle, className }: ChartLegendProps) {
  return (
    <div
      className={clsx(
        "pb:flex pb:flex-wrap pb:items-center pb:gap-x-4 pb:gap-y-1.5 pb:text-xs pb:text-slate-700",
        className,
      )}
    >
      {items.map((item) => {
        const marker =
          item.shape === "line" ? (
            <span
              className="pb:inline-block pb:h-0.5 pb:w-3.5 pb:rounded-full"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
          ) : item.shape === "dot" ? (
            <span
              className="pb:inline-block pb:h-2.5 pb:w-2.5 pb:rounded-full"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
          ) : (
            <span
              className="pb:inline-block pb:h-2.5 pb:w-2.5 pb:rounded-xs"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
          );

        if (onToggle) {
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onToggle(item.key)}
              aria-pressed={!item.muted}
              className={clsx(
                "pb:inline-flex pb:cursor-pointer pb:items-center pb:gap-1.5 pb:rounded-md pb:px-1.5 pb:py-0.5 pb:transition-opacity hover:pb:bg-slate-100",
                item.muted && "pb:opacity-40",
              )}
            >
              {marker}
              <span>{item.label}</span>
            </button>
          );
        }

        return (
          <span
            key={item.key}
            className={clsx(
              "pb:inline-flex pb:items-center pb:gap-1.5",
              item.muted && "pb:opacity-40",
            )}
          >
            {marker}
            <span>{item.label}</span>
          </span>
        );
      })}
    </div>
  );
}
