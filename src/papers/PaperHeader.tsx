import clsx from "clsx";

export interface PaperAuthor {
  name: string;
  url?: string;
  /** 1-based affiliation index (or array of indices) matching `affiliations`. */
  affiliationIndices?: number[];
  /** Mark corresponding author with an asterisk (*). */
  corresponding?: boolean;
  /** Mark equal contribution with a dagger (†). */
  equalContribution?: boolean;
}

export interface PaperAffiliationObject {
  /** Institution or organization display name. */
  name: string;
  /** Optional small organization logo URL (SVG/PNG). */
  logoUrl?: string;
  /** Accessible alt text for the logo (defaults to `${name} logo`). */
  logoAlt?: string;
  /** Optional link to the organization/lab website. */
  url?: string;
}

export type PaperAffiliation = string | PaperAffiliationObject;

export interface PaperLink {
  label: string;
  href: string;
  kind?: "pdf" | "arxiv" | "code" | "data" | "bibtex" | "video" | "external";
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
  /** Ordered list of institutional affiliations (indexed from 1), with optional org logos. */
  affiliations?: PaperAffiliation[];
  /** Footnote text when any author has `equalContribution` (default: "Equal contribution"). */
  equalContributionNote?: string;
  /** Footnote text when any author has `corresponding` (default: "Corresponding author"). */
  correspondingNote?: string;
  /** Action buttons (Paper PDF, arXiv, Code, Data, Video, BibTeX, etc.). */
  links?: PaperLink[];
  /** Optional back-link to peerbots.org research page. */
  backLink?: { label: string; href: string };
  /** Header text alignment (default: "center" for classic academic paper title block). */
  align?: "center" | "left";
  className?: string;
}

function LinkIcon({ kind }: { kind?: PaperLink["kind"] }) {
  const cls = "pb:h-3.5 pb:w-3.5 pb:shrink-0";
  switch (kind) {
    case "pdf":
    case "arxiv":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className={cls} aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M4.5 2A1.5 1.5 0 0 0 3 3.5v13A1.5 1.5 0 0 0 4.5 18h11a1.5 1.5 0 0 0 1.5-1.5V7.621a1.5 1.5 0 0 0-.44-1.06l-4.12-4.122A1.5 1.5 0 0 0 11.378 2H4.5Zm2.25 8.5a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Zm0 3a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 0-1.5h-4.5Z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "code":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className={cls} aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M6.28 5.22a.75.75 0 0 1 0 1.06L2.56 10l3.72 3.72a.75.75 0 0 1-1.06 1.06L.97 10.53a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Zm7.44 0a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L17.44 10l-3.72-3.72a.75.75 0 0 1 0-1.06ZM11.377 3.011a.75.75 0 0 1 .612.867l-2.5 14.5a.75.75 0 0 1-1.478-.255l2.5-14.5a.75.75 0 0 1 .866-.612Z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "data":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M10 2C5.58 2 2 3.34 2 5v2c0 1.66 3.58 3 8 3s8-1.34 8-3V5c0-1.66-3.58-3-8-3Z" />
          <path d="M2 9.5V12c0 1.66 3.58 3 8 3s8-1.34 8-3V9.5c-1.72 1.25-4.64 2-8 2s-6.28-.75-8-2Z" />
          <path d="M2 14.5V16c0 1.66 3.58 3 8 3s8-1.34 8-3v-1.5c-1.72 1.25-4.64 2-8 2s-6.28-.75-8-2Z" />
        </svg>
      );
    case "video":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M3.25 4A2.25 2.25 0 0 0 1 6.25v7.5A2.25 2.25 0 0 0 3.25 16h7.5A2.25 2.25 0 0 0 13 13.75v-7.5A2.25 2.25 0 0 0 10.75 4h-7.5ZM19 4.75a.75.75 0 0 0-1.28-.53l-3 3a.75.75 0 0 0-.22.53v4.5c0 .199.079.39.22.53l3 3a.75.75 0 0 0 1.28-.53V4.75Z" />
        </svg>
      );
    case "bibtex":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className={cls} aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M4.25 5.5a.75.75 0 0 0-.75.75v4.5c0 .414.336.75.75.75h2.25v2.25a.75.75 0 0 1-1.5 0V13H4.25a2.25 2.25 0 0 1-2.25-2.25v-4.5A2.25 2.25 0 0 1 4.25 4h2.5A2.25 2.25 0 0 1 9 6.25v4.5a5.25 5.25 0 0 1-3.25 4.86.75.75 0 0 1-.57-1.39A3.75 3.75 0 0 0 7.5 10.75V6.25a.75.75 0 0 0-.75-.75h-2.5Zm9 0a.75.75 0 0 0-.75.75v4.5c0 .414.336.75.75.75h2.25v2.25a.75.75 0 0 1-1.5 0V13h-.75A2.25 2.25 0 0 1 11 10.75v-4.5A2.25 2.25 0 0 1 13.25 4h2.5A2.25 2.25 0 0 1 18 6.25v4.5a5.25 5.25 0 0 1-3.25 4.86.75.75 0 0 1-.57-1.39 3.75 3.75 0 0 0 2.32-3.47V6.25a.75.75 0 0 0-.75-.75h-2.5Z"
            clipRule="evenodd"
          />
        </svg>
      );
    default:
      return null;
  }
}

/**
 * Academic paper hero header modeled after modern conference paper websites
 * (Nerfies / Distill / HRI), with venue badge, author & affiliation blocks
 * supporting small organization logos, footnotes, and icon action buttons.
 */
export function PaperHeader({
  venue,
  title,
  subtitle,
  authors,
  affiliations = [],
  equalContributionNote = "Equal contribution",
  correspondingNote = "Corresponding author",
  links = [],
  backLink,
  align = "center",
  className,
}: PaperHeaderProps) {
  const isCentered = align === "center";
  const normalizedAffiliations: PaperAffiliationObject[] = affiliations.map(
    (a) => (typeof a === "string" ? { name: a } : a),
  );
  const hasEqual = authors.some((a) => a.equalContribution);
  const hasCorresponding = authors.some((a) => a.corresponding);

  return (
    <header
      className={clsx(
        "pb:border-b pb:border-slate-200/80 pb:bg-gradient-to-b pb:from-teal-50/70 pb:via-white pb:to-white pb:pb-10 pb:pt-8 sm:pb:pt-12",
        className,
      )}
    >
      <div className="pb:mx-auto pb:max-w-4xl pb:px-4 sm:pb:px-6">
        {backLink && (
          <div className="pb:mb-5 pb:text-left">
            <a
              href={backLink.href}
              className="pb:inline-flex pb:items-center pb:gap-1.5 pb:text-xs pb:font-semibold pb:text-teal-800 pb:no-underline hover:pb:underline"
            >
              <span aria-hidden="true">←</span>
              <span>{backLink.label}</span>
            </a>
          </div>
        )}

        <div className={clsx(isCentered && "pb:text-center")}>
          {venue && (
            <div className="pb:mb-4">
              <span className="pb:inline-flex pb:items-center pb:rounded-full pb:border pb:border-teal-200 pb:bg-teal-50 pb:px-3.5 pb:py-1 pb:text-xs pb:font-bold pb:tracking-wide pb:text-teal-900">
                {venue}
              </span>
            </div>
          )}

          <h1 className="pb:m-0 pb:text-3xl pb:font-extrabold pb:tracking-tight pb:text-slate-900 sm:pb:text-4xl lg:pb:text-[2.65rem] lg:pb:leading-[1.15]">
            {title}
          </h1>

          {subtitle && (
            <p
              className={clsx(
                "pb:mt-4 pb:max-w-3xl pb:text-base pb:leading-relaxed pb:text-slate-600 sm:pb:text-lg",
                isCentered && "pb:mx-auto",
              )}
            >
              {subtitle}
            </p>
          )}

          {/* Author block */}
          {authors.length > 0 && (
            <div
              className={clsx(
                "pb:mt-7 pb:flex pb:flex-wrap pb:items-baseline pb:gap-x-5 pb:gap-y-2 pb:text-base pb:font-medium pb:text-slate-800 sm:pb:text-[1.06rem]",
                isCentered && "pb:justify-center",
              )}
            >
              {authors.map((author, idx) => (
                <span
                  key={`${author.name}-${idx}`}
                  className="pb:inline-flex pb:items-baseline"
                >
                  {author.url ? (
                    <a
                      href={author.url}
                      target="_blank"
                      rel="noreferrer"
                      className="pb:text-teal-900 pb:no-underline pb:underline-offset-2 hover:pb:text-teal-700 hover:pb:underline"
                    >
                      {author.name}
                    </a>
                  ) : (
                    <span className="pb:text-slate-900">{author.name}</span>
                  )}
                  {author.affiliationIndices &&
                    author.affiliationIndices.length > 0 && (
                      <sup className="pb:ml-0.5 pb:text-[11px] pb:font-semibold pb:text-teal-700">
                        {author.affiliationIndices.join(",")}
                      </sup>
                    )}
                  {author.equalContribution && (
                    <sup
                      className="pb:ml-0.5 pb:text-[11px] pb:font-semibold pb:text-slate-500"
                      title={equalContributionNote}
                    >
                      †
                    </sup>
                  )}
                  {author.corresponding && (
                    <sup
                      className="pb:ml-0.5 pb:text-[11px] pb:font-semibold pb:text-rose-600"
                      title={correspondingNote}
                    >
                      *
                    </sup>
                  )}
                </span>
              ))}
            </div>
          )}

          {/* Affiliations with optional organization logos */}
          {normalizedAffiliations.length > 0 && (
            <div
              className={clsx(
                "pb:mt-4 pb:flex pb:flex-wrap pb:items-center pb:gap-x-6 pb:gap-y-2.5 pb:text-sm pb:text-slate-600",
                isCentered && "pb:justify-center",
              )}
            >
              {normalizedAffiliations.map((aff, idx) => {
                const showIndex = normalizedAffiliations.length > 1;
                const inner = (
                  <span className="pb:inline-flex pb:items-center pb:gap-2">
                    {showIndex && (
                      <sup className="pb:font-semibold pb:text-teal-700">
                        {idx + 1}
                      </sup>
                    )}
                    {aff.logoUrl && (
                      <img
                        src={aff.logoUrl}
                        alt={aff.logoAlt ?? `${aff.name} logo`}
                        className="pb:h-5 pb:w-auto pb:max-w-[84px] pb:object-contain"
                      />
                    )}
                    <span className="pb:font-medium pb:text-slate-700">
                      {aff.name}
                    </span>
                  </span>
                );

                return aff.url ? (
                  <a
                    key={`${aff.name}-${idx}`}
                    href={aff.url}
                    target="_blank"
                    rel="noreferrer"
                    className="pb:no-underline hover:pb:underline"
                  >
                    {inner}
                  </a>
                ) : (
                  <span key={`${aff.name}-${idx}`}>{inner}</span>
                );
              })}
            </div>
          )}

          {/* Author footnotes */}
          {(hasEqual || hasCorresponding) && (
            <div
              className={clsx(
                "pb:mt-2.5 pb:flex pb:flex-wrap pb:gap-x-4 pb:gap-y-1 pb:text-xs pb:text-slate-500",
                isCentered && "pb:justify-center",
              )}
            >
              {hasEqual && (
                <span>
                  <sup className="pb:mr-0.5 pb:font-semibold">†</sup>
                  {equalContributionNote}
                </span>
              )}
              {hasCorresponding && (
                <span>
                  <sup className="pb:mr-0.5 pb:font-semibold pb:text-rose-600">
                    *
                  </sup>
                  {correspondingNote}
                </span>
              )}
            </div>
          )}

          {/* Resource action buttons */}
          {links.length > 0 && (
            <nav
              aria-label="Paper resources"
              className={clsx(
                "pb:mt-7 pb:flex pb:flex-wrap pb:items-center pb:gap-2.5",
                isCentered && "pb:justify-center",
              )}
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
                      "pb:inline-flex pb:items-center pb:gap-2 pb:rounded-full pb:px-4 pb:py-2 pb:text-xs pb:font-semibold pb:no-underline pb:transition-all sm:pb:text-sm",
                      isPrimary
                        ? "pb:bg-slate-900 pb:text-white pb:shadow-xs hover:pb:bg-teal-800"
                        : "pb:border pb:border-slate-300 pb:bg-white pb:text-slate-800 hover:pb:border-teal-500 hover:pb:text-teal-900",
                    )}
                  >
                    <LinkIcon kind={link.kind} />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
