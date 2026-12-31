import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { LazyStage } from "./lazy-stage";

export type CatalogCardProps = {
  slug: string;
  title: string;
  groupLabel: string;
  isNew?: boolean;
  eager?: boolean;
  children: ReactNode;
};

/** Visual-first preview card shared across Overview and Catalog grids. */
export function CatalogCard({
  slug,
  title,
  groupLabel,
  isNew = false,
  eager = false,
  children,
}: CatalogCardProps) {
  return (
    <article
      id={slug}
      data-catalog-card=""
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-2 transition-[border-color,box-shadow] duration-200 hover:border-[#4f8dff]/35 hover:shadow-[0_18px_44px_-28px_rgba(37,99,235,0.42)]"
    >
      <div className="relative h-[265px] w-full overflow-hidden rounded-xl border border-black/[0.05] bg-stage sm:h-[285px] dark:border-white/[0.06]">
        <LazyStage eager={eager} flush compact>
          <div className="flex h-full w-full items-center justify-center p-5 [&:has([data-scaled-stage])]:p-0 [&:has([data-lanyard-stage])]:p-0">
            {children}
          </div>
        </LazyStage>
      </div>

      <div className="flex items-center justify-between gap-3 px-2.5 pt-3 pb-1.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Link
              href={`/docs/${slug}`}
              className="truncate text-[14px] font-semibold tracking-tight text-fg transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
            >
              {title}
            </Link>
            {isNew && (
              <span className="badge-blue shrink-0 px-1.5 py-0.5 text-[10px] font-medium leading-none">
                New
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">{groupLabel}</p>
        </div>

        <Link
          href={`/docs/${slug}`}
          aria-label={`Open ${title}`}
          title={`Open ${title}`}
          className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-brand-gradient hover:text-white hover:shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
        >
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
