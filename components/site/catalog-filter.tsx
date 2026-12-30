"use client";

import { Suspense, useEffect, useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { SearchIcon } from "./icons";

export type CatalogEntry = {
  slug: string;
  title: string;
  text: string;
  tags: string[];
  node: ReactNode;
};

function GroupParamSync({
  availableTags,
  onSelectTag,
}: {
  availableTags: string[];
  onSelectTag: (tag: string) => void;
}) {
  const searchParams = useSearchParams();
  const group = searchParams.get("group")?.toLowerCase();

  useEffect(() => {
    if (group === "ai" && availableTags.includes("AI")) {
      onSelectTag("AI");
    } else if (group === "text" && availableTags.includes("Text")) {
      onSelectTag("Text");
    } else if (!group) {
      onSelectTag("All");
    }
  }, [group, availableTags, onSelectTag]);

  return null;
}

/** Interactive search and tag filter bar for catalog pages. */
export function CatalogGrid({
  entries,
  categoryTitle,
}: {
  entries: CatalogEntry[];
  categoryTitle: string;
}) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>("All");

  const availableTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of entries) {
      for (const tag of entry.tags) {
        if (tag.toLowerCase() === categoryTitle.toLowerCase().replace(/s$/, "")) continue;
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 7)
      .map(([tag]) => tag);
    return ["All", ...sorted];
  }, [entries, categoryTitle]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (activeTag !== "All" && !entry.tags.includes(activeTag)) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.text.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [entries, query, activeTag]);

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <GroupParamSync availableTags={availableTags} onSelectTag={setActiveTag} />
      </Suspense>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Filter ${categoryTitle.toLowerCase()}...`}
            aria-label={`Filter ${categoryTitle}`}
            className="h-9 w-full rounded-full border border-line bg-surface pl-9 pr-8 text-xs text-fg outline-none transition-colors placeholder:text-muted-foreground focus:border-line-strong"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear filter"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-fg"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {availableTags.length > 1 && (
          <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
            {availableTags.map((tag) => {
              const selected = activeTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveTag(tag)}
                  className={
                    selected
                      ? "btn-primary h-7 px-3 text-xs"
                      : "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
                  }
                >
                  {tag}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface px-6 py-14 text-center">
          <p className="text-sm font-medium text-fg">No matching {categoryTitle.toLowerCase()}</p>
          <p className="mt-1 text-xs text-muted-foreground">Try clearing your search query or selecting All.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTag("All");
            }}
            className="btn-secondary mt-4 h-8 px-4 text-xs"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-7">
          {filtered.map((entry) => (
            <section key={entry.slug} id={entry.slug} className="scroll-mt-24">
              {entry.node}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
