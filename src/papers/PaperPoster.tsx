import type { ReactNode } from "react";
import clsx from "clsx";

export interface PaperPosterProps {
  /** Anchor ID for table-of-contents linking (default: "poster"). */
  id?: string;
  /** Section heading (default: "Conference Poster"). */
  title?: string;
  /** Optional high-resolution poster preview image (PNG/JPG/WebP). */
  imageUrl?: string;
  /** Accessible alt text for the poster image. */
  imageAlt?: string;
  /** Optional PDF URL for inline embedding and/or full-resolution download. */
  pdfUrl?: string;
  /** Optional caption below the poster. */
  caption?: ReactNode;
  className?: string;
}

/**
 * Conference poster showcase supporting a crisp image preview (with optional
 * PDF download) or an inline PDF iframe viewer.
 */
export function PaperPoster({
  id = "poster",
  title = "Conference Poster",
  imageUrl,
  imageAlt = "Conference poster preview",
  pdfUrl,
  caption,
  className,
}: PaperPosterProps) {
  const downloadHref = pdfUrl ?? imageUrl;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={clsx(
        "pb:rounded-2xl pb:border pb:border-slate-200/90 pb:bg-white pb:p-4 pb:shadow-xs sm:pb:p-6",
        className,
      )}
    >
      <div className="pb:mb-3 pb:flex pb:flex-wrap pb:items-center pb:justify-between pb:gap-2">
        <h2
          id={`${id}-heading`}
          className="pb:m-0 pb:text-base pb:font-bold pb:tracking-tight pb:text-slate-900 sm:pb:text-lg"
        >
          {title}
        </h2>
        {downloadHref && (
          <a
            href={downloadHref}
            target="_blank"
            rel="noreferrer"
            className="pb:inline-flex pb:items-center pb:gap-1.5 pb:rounded-full pb:border pb:border-slate-300 pb:bg-white pb:px-3 pb:py-1 pb:text-xs pb:font-semibold pb:text-slate-800 pb:no-underline hover:pb:border-teal-500 hover:pb:text-teal-900"
          >
            {pdfUrl ? "Download Poster PDF ↗" : "Open Full Resolution ↗"}
          </a>
        )}
      </div>

      {imageUrl ? (
        <div className="pb:overflow-hidden pb:rounded-xl pb:border pb:border-slate-200 pb:bg-slate-50">
          {downloadHref ? (
            <a href={downloadHref} target="_blank" rel="noreferrer">
              <img
                src={imageUrl}
                alt={imageAlt}
                loading="lazy"
                className="pb:block pb:h-auto pb:w-full"
              />
            </a>
          ) : (
            <img
              src={imageUrl}
              alt={imageAlt}
              loading="lazy"
              className="pb:block pb:h-auto pb:w-full"
            />
          )}
        </div>
      ) : pdfUrl ? (
        <div className="pb:h-[520px] pb:w-full pb:overflow-hidden pb:rounded-xl pb:border pb:border-slate-200 pb:bg-slate-50">
          <iframe
            src={pdfUrl}
            title={title}
            loading="lazy"
            className="pb:h-full pb:w-full pb:border-0"
          />
        </div>
      ) : null}

      {caption && (
        <p className="pb:m-0 pb:mt-3 pb:text-xs pb:leading-relaxed pb:text-slate-600 sm:pb:text-sm">
          {caption}
        </p>
      )}
    </section>
  );
}
