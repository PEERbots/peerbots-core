import { useEffect, useState, type ReactNode } from "react";
import clsx from "clsx";

export interface PaperSectionItem {
  id: string;
  label: string;
}

export interface PaperLayoutProps {
  /** Optional sticky section table of contents rendered on wide screens. */
  sections?: PaperSectionItem[];
  /** Optional header element (typically `<PaperHeader />`). */
  header?: ReactNode;
  /** Optional footer element. */
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Responsive academic paper page shell with a readable main column,
 * optional sticky section navigation with scroll spy, and clean Peerbots
 * typography rhythm.
 */
export function PaperLayout({
  sections = [],
  header,
  footer,
  children,
  className,
}: PaperLayoutProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );

    for (const sec of sections) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sections]);

  return (
    <div
      className={clsx(
        "pb:min-h-screen pb:bg-white pb:text-slate-800 pb:antialiased",
        className,
      )}
    >
      {header}

      <div className="pb:mx-auto pb:max-w-6xl pb:px-4 pb:py-10 sm:pb:px-6 lg:pb:py-14">
        <div
          className={clsx(
            sections.length > 0
              ? "lg:pb:grid lg:pb:grid-cols-[200px_minmax(0,1fr)] lg:pb:gap-10"
              : "",
          )}
        >
          {sections.length > 0 && (
            <aside className="pb:hidden lg:pb:block">
              <nav
                aria-label="Paper sections"
                className="pb:sticky pb:top-8 pb:space-y-1 pb:border-l pb:border-slate-200 pb:pl-3"
              >
                <div className="pb:mb-2 pb:text-[11px] pb:font-bold pb:uppercase pb:tracking-wider pb:text-slate-400">
                  Contents
                </div>
                {sections.map((sec) => {
                  const isActive = activeId === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={clsx(
                        "pb:block pb:rounded-md pb:px-2 pb:py-1.5 pb:text-xs pb:no-underline pb:transition-colors",
                        isActive
                          ? "pb:bg-teal-50 pb:font-bold pb:text-teal-900"
                          : "pb:font-medium pb:text-slate-600 hover:pb:bg-slate-50 hover:pb:text-slate-900",
                      )}
                    >
                      {sec.label}
                    </a>
                  );
                })}
              </nav>
            </aside>
          )}

          <main className="pb:min-w-0 pb:space-y-10">{children}</main>
        </div>
      </div>

      {footer && (
        <footer className="pb:border-t pb:border-slate-200/80 pb:bg-slate-50/70 pb:py-8">
          <div className="pb:mx-auto pb:max-w-6xl pb:px-4 pb:text-xs pb:text-slate-500 sm:pb:px-6">
            {footer}
          </div>
        </footer>
      )}
    </div>
  );
}
