import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRightIcon } from "./icons";
import { LazyStage } from "./lazy-stage";
import manifest from "@/public/previews/manifest.json";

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
  const version = (manifest as Record<string, string>)[slug];

  return (
    <article
      id={slug}
      data-catalog-card=""
      className="soft-card group relative flex flex-col overflow-hidden p-1.5"
    >
      {/* Screenshot; live preview only until one is captured */}
      <div
        className={`relative w-full overflow-hidden rounded-[26px] bg-bg ${
          wide ? "h-[330px] sm:h-[460px]" : "h-[285px] sm:h-[320px]"
        }`}
      >
        {version ? (
          <Link href={`/docs/${slug}`} tabIndex={-1} aria-hidden>
            {["light", "dark"].map((theme) => (
              <img
                key={theme}
                src={`/previews/${slug}-${theme}.jpg?v=${version}`}
                alt=""
                loading={eager ? "eager" : "lazy"}
                className={`h-full w-full object-cover object-top ${theme === "light" ? "dark:hidden" : "hidden dark:block"}`}
              />
            ))}
          </Link>
        ) : (
        <LazyStage eager={eager} flush compact>
          <div className="flex h-full w-full items-center justify-center p-4 [&:has([data-scaled-stage])]:p-0 [&:has([data-lanyard-stage])]:p-0">
            {children}
          </div>
        </LazyStage>
        )}
      </div>

      {/* Compact Single-Row Footer */}
      <div className="flex items-center justify-between gap-3 px-3 py-2.5">
        <Link
          href={`/docs/${slug}`}
          className="flex min-w-0 items-center gap-2 text-[13.5px] font-medium tracking-[-0.015em] text-fg transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
          className="inline-flex h-10 shrink-0 items-center gap-1 rounded-full bg-bg px-3 text-xs font-medium text-fg shadow-[0_1px_2px_rgba(13,13,13,0.06)] transition-all hover:shadow-[0_4px_12px_-4px_rgba(13,13,13,0.16)]"
        >
          <span>View</span>
          <ChevronRightIcon className="size-3 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
