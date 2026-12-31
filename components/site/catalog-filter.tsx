"use client";

import { Suspense, useMemo, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";

export type CatalogEntry = {
  slug: string;
  title: string;
  text: string;
  tags: string[];
  node: ReactNode;
};

function CatalogList({ entries }: { entries: CatalogEntry[] }) {
  const searchParams = useSearchParams();
  const group = searchParams.get("group")?.toLowerCase();

  const visible = useMemo(() => {
    if (group === "ai") return entries.filter((entry) => entry.tags.includes("AI"));
    if (group === "text") return entries.filter((entry) => entry.tags.includes("Text"));
    return entries;
  }, [entries, group]);

  return (
    <div className="space-y-7">
      {visible.map((entry) => (
        <section key={entry.slug} id={entry.slug} className="scroll-mt-24">
          {entry.node}
        </section>
      ))}
    </div>
  );
}

/** Renders catalog preview cards, supporting `?group=ai` and `?group=text` filtering. */
export function CatalogGrid({
  entries,
}: {
  entries: CatalogEntry[];
  categoryTitle?: string;
}) {
  return (
    <Suspense
      fallback={
        <div className="space-y-7">
          {entries.map((entry) => (
            <section key={entry.slug} id={entry.slug} className="scroll-mt-24">
              {entry.node}
            </section>
          ))}
        </div>
      }
    >
      <CatalogList entries={entries} />
    </Suspense>
  );
}
