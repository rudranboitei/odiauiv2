import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRightIcon } from "./icons";
import { LazyStage } from "./lazy-stage";

export type CatalogCardProps = {
  slug: string;
  title: string;
  groupLabel?: string;
  isNew?: boolean;
  eager?: boolean;
  wide?: boolean;
  children: ReactNode;
};

/** Preview-first smooth card: minimal padding, huge live stage, compact single-row footer. */
export function CatalogCard({
  slug,
  title,
  isNew = false,
  eager = false,
  wide = false,
  children,
}: CatalogCardProps) {
  return (
    <article
      id={slug}
      data-catalog-card=""
      className="soft-card group relative flex flex-col overflow-hidden p-1.5"
    >
      {/* Dominant Live Preview Stage */}
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-line/70 bg-bg ${
          wide ? "h-[300px] sm:h-[400px]" : "h-[260px] sm:h-[300px]"
        }`}
      >
        <LazyStage eager={eager} flush compact>
          <div className="flex h-full w-full items-center justify-center p-4 [&:has([data-scaled-stage])]:p-0 [&:has([data-lanyard-stage])]:p-0">
            {children}
          </div>
        </LazyStage>
      </div>

      {/* Compact Single-Row Footer */}
      <div className="flex items-center justify-between gap-3 px-2.5 py-2">
        <Link
          href={`/docs/${slug}`}
          className="flex min-w-0 items-center gap-2 text-[13px] font-medium tracking-[-0.015em] text-fg transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="truncate">{title}</span>
          {isNew && (
            <span className="badge-blue shrink-0 px-1.5 py-0.5 text-xs leading-none">
              New
            </span>
          )}
        </Link>

        <Link
          href={`/docs/${slug}`}
          aria-label={`Open ${title}`}
          title={`Open ${title}`}
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-line bg-surface-elevated px-3 text-xs font-medium text-fg transition-colors hover:bg-bg"
        >
          <span>View</span>
          <ChevronRightIcon className="size-3 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
