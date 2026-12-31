"use client";

import { useEffect, useState, type ReactNode } from "react";
import { List } from "lucide-react";

export type TocEntry = {
  id: string;
  label: string;
};

/** Sticky right-hand "On this page" table of contents. */
export function TableOfContents({ items }: { items: TocEntry[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;
    setActiveId(items[0].id);

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: [0, 0.25, 0.75] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <aside className="hidden xl:block">
      <div className="sticky top-20 space-y-2.5">
        <div className="flex items-center gap-2 px-2.5 text-xs font-medium text-muted-foreground">
          <List className="size-3.5 shrink-0" />
          <span>On this page</span>
        </div>
        <nav aria-label="On this page" className="space-y-0.5">
          {items.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`block truncate rounded-lg px-2.5 py-1.5 text-[13px] transition-colors ${
                  active
                    ? "bg-surface font-medium text-fg"
                    : "text-muted-foreground hover:bg-surface/60 hover:text-fg"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

/** Standard 2-column content + right TOC rail layout used inside the site's main area. */
export function PageWithToc({
  children,
  toc = [],
}: {
  children: ReactNode;
  toc?: TocEntry[];
  ctaTitle?: string;
  ctaBody?: string;
  ctaHref?: string;
  ctaLabel?: string;
  ctaExternal?: boolean;
}) {
  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-12">
      <div className="min-w-0">{children}</div>
      <TableOfContents items={toc} />
    </div>
  );
}
