import clsx from "clsx";

export interface PaperAuthor {
  name: string;
  url?: string;
  /** 1-based affiliation index (or array of indices) matching `affiliations`. */
  affiliationIndices?: number[];
  /** Mark corresponding author with an asterisk. */
  corresponding?: boolean;
}

export interface PaperLink {
  label: string;
  href: string;
  kind?: "pdf" | "arxiv" | "code" | "data" | "bibtex" | "external";
}

export interface PaperHeaderProps {
  /** Venue or acceptance badge (e.g. "HRI 2026 · Accepted Paper"). */
  venue?: string;
  /** Main paper title. */
  title: string;
  /** Optional subtitle or one-sentence TL;DR under the title. */
  subtitle?: string;
  /** Ordered list of authors. */
  authors: PaperAuthor[];
  /** Ordered list of institutional affiliations (indexed from 1). */
  affiliations?: string[];
  /** Action buttons (Paper PDF, Code, Data, BibTeX, etc.). */
  links?: PaperLink[];
  /** Optional back-link to peerbots.org research page. */
  backLink?: { label: string; href: string };
  className?: string;
}

/**
 * Academic paper hero header with venue badge, author/affiliation block,
 * and standard conference action buttons (PDF, arXiv, Code, Data, BibTeX).
 */
export function PaperHeader({
  venue,
  title,
  subtitle,
  authors,
  affiliations = [],
  links = [],
  backLink,
  className,
}: PaperHeaderProps) {
  return (
    <header
      className={clsx(
        "pb:border-b pb:border-slate-200/80 pb:bg-gradient-to-b pb:from-teal-50/70 pb:via-white pb:to-white pb:pb-10 pb:pt-8 sm:pb:pt-12",
        className,
      )}
    >
      <div className="pb:mx-auto pb:max-w-4xl pb:px-4 sm:pb:px-6">
        {backLink && (
          <div className="pb:mb-5">
            <a
              href={backLink.href}
              className="pb:inline-flex pb:items-center pb:gap-1.5 pb:text-xs pb:font-semibold pb:text-teal-800 pb:no-underline hover:pb:underline"
            >
              <span aria-hidden="true">←</span>
              <span>{backLink.label}</span>
            </a>
          </div>
        )}

        {venue && (
          <div className="pb:mb-4">
            <span className="pb:inline-flex pb:items-center pb:rounded-full pb:border pb:border-teal-200 pb:bg-teal-50 pb:px-3 pb:py-1 pb:text-xs pb:font-bold pb:tracking-wide pb:text-teal-900">
              {venue}
            </span>
          </div>
        )}

        <h1 className="pb:m-0 pb:text-3xl pb:font-extrabold pb:tracking-tight pb:text-slate-900 sm:pb:text-4xl lg:pb:text-[2.6rem] lg:pb:leading-[1.15]">
          {title}
        </h1>

        {subtitle && (
          <p className="pb:mt-4 pb:max-w-3xl pb:text-base pb:leading-relaxed pb:text-slate-600 sm:pb:text-lg">
            {subtitle}
          </p>
        )}

        {authors.length > 0 && (
          <div className="pb:mt-6 pb:flex pb:flex-wrap pb:items-baseline pb:gap-x-4 pb:gap-y-1.5 pb:text-sm pb:font-medium pb:text-slate-800 sm:pb:text-base">
            {authors.map((author, idx) => (
              <span key={`${author.name}-${idx}`} className="pb:inline-flex pb:items-baseline">
                {author.url ? (
                  <a
                    href={author.url}
                    target="_blank"
                    rel="noreferrer"
                    className="pb:text-slate-900 pb:underline-offset-2 hover:pb:text-teal-800 hover:pb:underline"
                  >
                    {author.name}
                  </a>
                ) : (
                  <span>{author.name}</span>
                )}
                {author.affiliationIndices && author.affiliationIndices.length > 0 && (
                  <sup className="pb:ml-0.5 pb:text-[10px] pb:font-semibold pb:text-teal-700">
                    {author.affiliationIndices.join(",")}
                  </sup>
                )}
                {author.corresponding && (
                  <sup className="pb:ml-0.5 pb:text-[10px] pb:text-rose-600" title="Corresponding author">
                    *
                  </sup>
                )}
              </span>
            ))}
          </div>
        )}

        {affiliations.length > 0 && (
          <div className="pb:mt-2 pb:flex pb:flex-wrap pb:gap-x-5 pb:gap-y-1 pb:text-xs pb:text-slate-500 sm:pb:text-sm">
            {affiliations.map((aff, idx) => (
              <span key={aff}>
                <sup className="pb:mr-0.5 pb:font-semibold pb:text-teal-700">
                  {idx + 1}
                </sup>
                {aff}
              </span>
            ))}
          </div>
        )}

        {links.length > 0 && (
          <nav
            aria-label="Paper resources"
            className="pb:mt-7 pb:flex pb:flex-wrap pb:items-center pb:gap-2.5"
          >
            {links.map((link) => {
              const isHash = link.href.startsWith("#");
              const isPrimary = link.kind === "pdf" || link.kind === "arxiv";
              return (
                <a
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  target={isHash ? undefined : "_blank"}
                  rel={isHash ? undefined : "noreferrer"}
                  className={clsx(
                    "pb:inline-flex pb:items-center pb:gap-1.5 pb:rounded-full pb:px-4 pb:py-2 pb:text-xs pb:font-semibold pb:no-underline pb:transition-all sm:pb:text-sm",
                    isPrimary
                      ? "pb:bg-slate-900 pb:text-white hover:pb:bg-teal-800"
                      : "pb:border pb:border-slate-300 pb:bg-white pb:text-slate-800 hover:pb:border-teal-500 hover:pb:text-teal-900",
                  )}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
