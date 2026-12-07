import type { ReactNode } from "react";
import clsx from "clsx";
import type { PaperAffiliation } from "./PaperHeader";

export interface PaperAcknowledgmentsProps {
  /** Anchor ID for table-of-contents linking (default: "acknowledgments"). */
  id?: string;
  /** Section heading (default: "Acknowledgments"). */
  title?: string;
  /** Acknowledgments prose (funding, collaborators, participants, ethics/IRB). */
  children: ReactNode;
  /** Optional grant or award identifiers rendered as subtle badges. */
  grants?: string[];
  /** Optional funding agencies or partner organizations (supports small logos). */
  sponsors?: PaperAffiliation[];
  className?: string;
}

/**
 * Academic Acknowledgments & Funding section supporting grant numbers
 * and sponsor/partner organization logos.
 */
export function PaperAcknowledgments({
  id = "acknowledgments",
  title = "Acknowledgments",
  children,
  grants = [],
  sponsors = [],
  className,
}: PaperAcknowledgmentsProps) {
  const normalizedSponsors = sponsors.map((s) =>
    typeof s === "string" ? { name: s } : s,
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={clsx(
        "pb:rounded-2xl pb:bg-slate-50/70 pb:px-6 pb:py-8 sm:pb:px-8 sm:pb:py-10",
        className,
      )}
    >
      <h2
        id={`${id}-heading`}
        className="pb:m-0 pb:text-lg pb:font-extrabold pb:tracking-tight pb:text-slate-900 sm:pb:text-xl"
      >
        {title}
      </h2>

      <div className="pb:mt-3 pb:space-y-2 pb:text-sm pb:leading-relaxed pb:text-slate-600">
        {children}
      </div>

      {grants.length > 0 && (
        <div className="pb:mt-4 pb:flex pb:flex-wrap pb:items-center pb:gap-2">
          <span className="pb:text-[11px] pb:font-bold pb:uppercase pb:tracking-wider pb:text-slate-500">
            Grants:
          </span>
          {grants.map((grant) => (
            <span
              key={grant}
              className="pb:rounded-md pb:border pb:border-slate-200 pb:bg-white pb:px-2.5 pb:py-0.5 pb:font-mono pb:text-xs pb:text-slate-700"
            >
              {grant}
            </span>
          ))}
        </div>
      )}

      {normalizedSponsors.length > 0 && (
        <div className="pb:mt-6 pb:flex pb:flex-wrap pb:items-center pb:gap-x-8 pb:gap-y-4 pb:border-t pb:border-slate-200/80 pb:pt-5">
          {normalizedSponsors.map((sponsor, idx) => {
            const inner = (
              <span className="pb:inline-flex pb:items-center pb:gap-2.5">
                {sponsor.logoUrl && (
                  <img
                    src={sponsor.logoUrl}
                    alt={sponsor.logoAlt ?? `${sponsor.name} logo`}
                    className="pb:h-9 pb:w-auto pb:max-w-[140px] pb:object-contain"
                  />
                )}
                <span className="pb:text-xs pb:font-semibold pb:text-slate-700 sm:pb:text-sm">
                  {sponsor.name}
                </span>
              </span>
            );

            return sponsor.url ? (
              <a
                key={`${sponsor.name}-${idx}`}
                href={sponsor.url}
                target="_blank"
                rel="noreferrer"
                className="pb:no-underline hover:pb:underline"
              >
                {inner}
              </a>
            ) : (
              <span key={`${sponsor.name}-${idx}`}>{inner}</span>
            );
          })}
        </div>
      )}
    </section>
  );
}
