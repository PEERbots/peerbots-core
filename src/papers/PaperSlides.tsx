import type { ReactNode } from "react";
import clsx from "clsx";

export interface PaperSlidesProps {
  /** Anchor ID for table-of-contents linking (default: "slides"). */
  id?: string;
  /** Section heading (default: "Presentation Slides"). */
  title?: string;
  /**
   * Slides URL — accepts standard Google Slides share/edit/pub links
   * (automatically converted to an embeddable player), Speaker Deck / custom
   * embed URLs, or direct PDF slide decks.
   */
  src: string;
  /** Optional direct PDF download URL. */
  downloadUrl?: string;
  /** Optional caption below the slides deck. */
  caption?: ReactNode;
  className?: string;
}

function toSlidesEmbedUrl(raw: string): string {
  // Convert standard Google Slides URLs (.../presentation/d/<id>/edit or /pub) to /embed
  const gSlides = raw.match(
    /docs\.google\.com\/presentation\/d\/([A-Za-z0-9_-]+)/,
  );
  if (gSlides && !raw.includes("/embed")) {
    return `https://docs.google.com/presentation/d/${gSlides[1]}/embed?start=false&loop=false&delayms=3000`;
  }
  return raw;
}

/**
 * Responsive 16:9 presentation slides embed supporting Google Slides
 * (auto-converting standard share links into embeds), Speaker Deck, and PDFs.
 */
export function PaperSlides({
  id = "slides",
  title = "Presentation Slides",
  src,
  downloadUrl,
  caption,
  className,
}: PaperSlidesProps) {
  const embedUrl = toSlidesEmbedUrl(src);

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
        <div className="pb:flex pb:items-center pb:gap-2">
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="pb:text-xs pb:font-semibold pb:text-teal-800 pb:no-underline hover:pb:underline"
          >
            Open slides ↗
          </a>
          {downloadUrl && (
            <a
              href={downloadUrl}
              target="_blank"
              rel="noreferrer"
              className="pb:inline-flex pb:items-center pb:rounded-full pb:border pb:border-slate-300 pb:bg-white pb:px-3 pb:py-1 pb:text-xs pb:font-semibold pb:text-slate-800 pb:no-underline hover:pb:border-teal-500 hover:pb:text-teal-900"
            >
              Download PDF ↗
            </a>
          )}
        </div>
      </div>

      <div className="pb:relative pb:aspect-video pb:w-full pb:overflow-hidden pb:rounded-xl pb:border pb:border-slate-200 pb:bg-slate-50">
        <iframe
          src={embedUrl}
          title={title}
          allowFullScreen
          loading="lazy"
          className="pb:h-full pb:w-full pb:border-0"
        />
      </div>

      {caption && (
        <p className="pb:m-0 pb:mt-3 pb:text-xs pb:leading-relaxed pb:text-slate-600 sm:pb:text-sm">
          {caption}
        </p>
      )}
    </section>
  );
}
