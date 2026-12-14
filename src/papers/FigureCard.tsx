import type { ReactNode } from "react";
import clsx from "clsx";

export interface FigureCardProps {
  /** Optional anchor ID (e.g. "fig-4"). */
  id?: string;
  /** Figure number badge (e.g. "Figure 4"). */
  figureNumber?: string;
  /** Main title of the figure. */
  title: string;
  /** Detailed figure caption displayed below the visualization. */
  caption?: ReactNode;
  /** Optional interactive controls slot rendered in the top-right header. */
  controls?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Framed container for interactive paper figures with numbered title,
 * optional toolbar controls, and academic `<figcaption>`.
 */
export function FigureCard({
  id,
  figureNumber,
  title,
  caption,
  controls,
  children,
  className,
}: FigureCardProps) {
  return (
    <figure
      id={id}
      className={clsx(
        "pb:my-8 pb:rounded-2xl pb:border pb:border-slate-200/90 pb:bg-slate-50/50 pb:p-4 sm:pb:p-6",
        className,
      )}
    >
      <div className="pb:mb-4 pb:flex pb:flex-wrap pb:items-center pb:justify-between pb:gap-3">
        <div className="pb:flex pb:flex-wrap pb:items-baseline pb:gap-2">
          {figureNumber && (
            <span className="pb:rounded-md pb:bg-teal-900 pb:px-2 pb:py-0.5 pb:text-xs pb:font-bold pb:text-white">
              {figureNumber}
            </span>
          )}
          <span className="pb:text-sm pb:font-bold pb:text-slate-900 sm:pb:text-base">
            {title}
          </span>
        </div>
        {controls && (
          <div className="pb:flex pb:flex-wrap pb:items-center pb:gap-2">
            {controls}
          </div>
        )}
      </div>

      <div>{children}</div>

      {caption && (
        <figcaption className="pb:mt-4 pb:text-xs pb:leading-relaxed pb:text-slate-600 sm:pb:text-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
