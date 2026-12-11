import type { ReactNode } from "react";
import clsx from "clsx";

export interface KeyFindingCalloutProps {
  /** Small uppercase eyebrow label (default: "Key Finding"). */
  eyebrow?: string;
  /** Optional headline for the callout. */
  title?: string;
  /** Visual accent variant. */
  variant?: "teal" | "pink" | "slate";
  children: ReactNode;
  className?: string;
}

/**
 * Highlighted summary / TL;DR callout box for key paper takeaways.
 */
export function KeyFindingCallout({
  eyebrow = "Key Finding",
  title,
  variant = "teal",
  children,
  className,
}: KeyFindingCalloutProps) {
  const styles =
    variant === "pink"
      ? "pb:border-rose-200 pb:bg-rose-50/70 pb:text-slate-800"
      : variant === "slate"
        ? "pb:border-slate-200 pb:bg-slate-50 pb:text-slate-800"
        : "pb:border-teal-200 pb:bg-teal-50/70 pb:text-slate-800";

  const eyebrowStyle =
    variant === "pink"
      ? "pb:text-rose-700"
      : variant === "slate"
        ? "pb:text-slate-600"
        : "pb:text-teal-800";

  return (
    <div
      role="note"
      className={clsx(
        "pb:my-6 pb:rounded-2xl pb:border pb:p-5",
        styles,
        className,
      )}
    >
      <div
        className={clsx(
          "pb:text-[11px] pb:font-bold pb:uppercase pb:tracking-wider",
          eyebrowStyle,
        )}
      >
        {eyebrow}
      </div>
      {title && (
        <div className="pb:mt-1 pb:text-base pb:font-bold pb:text-slate-900">
          {title}
        </div>
      )}
      <div className="pb:mt-2 pb:text-sm pb:leading-relaxed">{children}</div>
    </div>
  );
}
