import type { ReactNode } from "react";
import clsx from "clsx";

export interface PaperTeaserProps {
  /** Teaser image, video, or interactive visual component. */
  children: ReactNode;
  /** Concise caption explaining the teaser visual. */
  caption?: ReactNode;
  className?: string;
}

/**
 * Hero teaser figure/visual container placed directly below `PaperHeader`
 * (standard on SIGGRAPH, CVPR, and HRI companion websites).
 */
export function PaperTeaser({
  children,
  caption,
  className,
}: PaperTeaserProps) {
  return (
    <figure
      className={clsx(
        "pb:m-0 pb:overflow-hidden pb:rounded-2xl pb:border pb:border-slate-200/90 pb:bg-white pb:shadow-xs",
        className,
      )}
    >
      <div className="pb:w-full">{children}</div>
      {caption && (
        <figcaption className="pb:border-t pb:border-slate-100 pb:bg-slate-50/70 pb:px-5 pb:py-3.5 pb:text-xs pb:leading-relaxed pb:text-slate-600 sm:pb:text-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
