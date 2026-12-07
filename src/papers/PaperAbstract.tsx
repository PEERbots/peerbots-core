import type { ReactNode } from "react";
import clsx from "clsx";

export interface PaperAbstractProps {
  /** Anchor ID for table-of-contents linking (default: "abstract"). */
  id?: string;
  /** Section heading (default: "Abstract"). */
  title?: string;
  /** Optional one-sentence TL;DR highlight rendered above the full abstract. */
  tldr?: string;
  /** Optional keyword chips displayed below the abstract text. */
  keywords?: string[];
  /** Abstract body paragraphs. */
  children: ReactNode;
  className?: string;
}

/**
 * Dedicated academic Abstract block with optional TL;DR callout line
 * and keyword tags, styled cleanly to sit directly below `PaperHeader`
 * or `PaperTeaser`.
 */
export function PaperAbstract({
  id = "abstract",
  title = "Abstract",
  tldr,
  keywords = [],
  children,
  className,
}: PaperAbstractProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={clsx(
        "pb:rounded-2xl pb:bg-slate-50/80 pb:px-6 pb:py-10 sm:pb:px-10 sm:pb:py-12",
        className,
      )}
    >
      <h2
        id={`${id}-heading`}
        className="pb:m-0 pb:text-center pb:text-xl pb:font-extrabold pb:tracking-tight pb:text-slate-900 sm:pb:text-2xl"
      >
        {title}
      </h2>

      {tldr && (
        <p className="pb:mx-auto pb:mt-5 pb:max-w-2xl pb:rounded-xl pb:bg-teal-50/90 pb:px-4 pb:py-3 pb:text-sm pb:leading-relaxed pb:text-teal-950">
          <strong className="pb:mr-1.5 pb:font-bold pb:text-teal-900">
            TL;DR:
          </strong>
          {tldr}
        </p>
      )}

      <div className="pb:mx-auto pb:mt-5 pb:max-w-2xl pb:space-y-4 pb:text-sm pb:leading-7 pb:text-slate-700 sm:pb:text-base sm:pb:leading-8">
        {children}
      </div>

      {keywords.length > 0 && (
        <div className="pb:mx-auto pb:mt-6 pb:flex pb:max-w-2xl pb:flex-wrap pb:items-center pb:justify-center pb:gap-2 pb:pt-2">
          <span className="pb:text-[11px] pb:font-bold pb:uppercase pb:tracking-wider pb:text-slate-500">
            Keywords:
          </span>
          {keywords.map((kw) => (
            <span
              key={kw}
              className="pb:rounded-full pb:bg-white pb:px-3 pb:py-0.5 pb:text-xs pb:font-medium pb:text-slate-700 pb:shadow-2xs"
            >
              {kw}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
