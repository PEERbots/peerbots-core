import { useState } from "react";
import clsx from "clsx";

export interface BibTeXCitationProps {
  /** Anchor ID (default: "bibtex"). */
  id?: string;
  /** Heading displayed above the BibTeX snippet. */
  title?: string;
  /** Raw BibTeX entry text. */
  bibtex: string;
  className?: string;
}

/**
 * Formatted BibTeX citation box with accessible one-click Copy button.
 */
export function BibTeXCitation({
  id = "bibtex",
  title = "Citation (BibTeX)",
  bibtex,
  className,
}: BibTeXCitationProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(bibtex.trim());
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id={id}
      aria-label={title}
      className={clsx(
        "pb:rounded-2xl pb:border pb:border-slate-200 pb:bg-slate-900 pb:p-5 pb:text-slate-100",
        className,
      )}
    >
      <div className="pb:mb-3 pb:flex pb:items-center pb:justify-between pb:gap-3">
        <h2 className="pb:m-0 pb:text-sm pb:font-bold pb:tracking-wide pb:text-white">
          {title}
        </h2>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy BibTeX citation to clipboard"
          className={clsx(
            "pb:cursor-pointer pb:rounded-lg pb:px-3 pb:py-1.5 pb:text-xs pb:font-semibold pb:transition-colors",
            copied
              ? "pb:bg-teal-500 pb:text-slate-950"
              : "pb:bg-slate-800 pb:text-slate-200 hover:pb:bg-slate-700",
          )}
        >
          {copied ? "Copied!" : "Copy BibTeX"}
        </button>
      </div>
      <pre className="pb:m-0 pb:overflow-x-auto pb:rounded-xl pb:bg-slate-950/70 pb:p-4 pb:font-mono pb:text-xs pb:leading-relaxed pb:text-teal-200">
        <code>{bibtex.trim()}</code>
      </pre>
    </section>
  );
}
