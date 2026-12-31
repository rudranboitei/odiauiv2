"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDownAZ, Check, SlidersHorizontal, X } from "lucide-react";
import { CatalogCard } from "./catalog-card";
import { SearchIcon } from "./icons";

export type CatalogEntry = {
  slug: string;
  title: string;
  text: string;
  tags: string[];
  groupLabel: string;
  isNew?: boolean;
  node: ReactNode;
};

type FilterOption = {
  id: string;
  label: string;
  match: (entry: CatalogEntry) => boolean;
};

function buildFilterOptions(categoryTitle: string, entries: CatalogEntry[]): FilterOption[] {
  const lower = categoryTitle.toLowerCase();
  if (lower === "components") {
    return [
      { id: "all", label: "All components", match: () => true },
      {
        id: "core",
        label: "Core UI",
        match: (e) => !e.tags.includes("Text"),
      },
      { id: "text", label: "Text Animations", match: (e) => e.tags.includes("Text") },
    ];
  }
  if (lower === "blocks") {
    return [
      { id: "all", label: "All blocks", match: () => true },
      { id: "hero", label: "Hero sections", match: (e) => e.tags.includes("Hero") },
      { id: "fintech", label: "Fintech", match: (e) => e.tags.includes("Fintech") || e.title.includes("Fintech") },
      { id: "splitly", label: "Splitly", match: (e) => e.tags.includes("Splitly") || e.title.includes("Splitly") },
    ];
  }
  const uniqueTags = Array.from(new Set(entries.flatMap((e) => e.tags))).filter(
    (t) => t !== "Template" && t !== "Landing",
  );
  return [
    { id: "all", label: "All templates", match: () => true },
    ...uniqueTags.slice(0, 5).map((tag) => ({
      id: tag.toLowerCase(),
      label: tag,
      match: (e: CatalogEntry) => e.tags.includes(tag),
    })),
  ];
}

function GroupParamReader({ onChange }: { onChange: (group: string) => void }) {
  const searchParams = useSearchParams();
  const group = searchParams.get("group")?.toLowerCase() ?? "all";
  useEffect(() => {
    onChange(group);
  }, [group, onChange]);
  return null;
}

/** Renders visual catalog grid, supporting `?group=text`, search, filter, and A-Z sort without layout shift. */
export function CatalogGrid({
  entries,
  categoryTitle = "Components",
  description = "",
}: {
  entries: CatalogEntry[];
  categoryTitle?: string;
  description?: string;
}) {
  const router = useRouter();

  const filterOptions = useMemo(
    () => buildFilterOptions(categoryTitle, entries),
    [categoryTitle, entries],
  );

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sortAlpha, setSortAlpha] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!filterOpen) return;
    const onDown = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [filterOpen]);

  const handleGroupChange = useMemo(
    () => (group: string) => {
      setActiveFilter(filterOptions.some((f) => f.id === group) ? group : "all");
    },
    [filterOptions],
  );

  const currentFilter = filterOptions.find((f) => f.id === activeFilter) ?? filterOptions[0];

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = entries.filter((entry) => {
      if (currentFilter && !currentFilter.match(entry)) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.slug.toLowerCase().includes(q) ||
        entry.groupLabel.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
    if (!sortAlpha) return filtered;
    return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
  }, [entries, currentFilter, query, sortAlpha]);

  const selectFilter = (id: string) => {
    setActiveFilter(id);
    setFilterOpen(false);
    if (categoryTitle.toLowerCase() === "components") {
      router.replace(id === "all" ? "/components" : `/components?group=${id}`, { scroll: false });
    }
  };

  const heading =
    activeFilter !== "all" && currentFilter
      ? currentFilter.label
      : `All ${categoryTitle.toLowerCase()}`;

  return (
    <div className="space-y-8">
      <Suspense fallback={null}>
        <GroupParamReader onChange={handleGroupChange} />
      </Suspense>

      {/* Clean Minimal Header */}
      <header className="max-w-[560px] space-y-2.5">
        <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-[34px]">
          {heading}
        </h1>
        <p className="text-[14.5px] leading-relaxed text-muted-foreground">
          {description}
        </p>
        <p className="text-xs text-muted-foreground/75">
          {visible.length} {visible.length === 1 ? "item" : "items"} · Tailwind CSS v4 &amp; Motion
        </p>
      </header>

      {/* Section Subheader */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-medium text-muted-foreground">
          {query.trim()
            ? `Search results for “${query.trim()}”`
            : activeFilter !== "all"
              ? `Filtered · ${currentFilter?.label}`
              : sortAlpha
                ? "Sorted A–Z"
                : "Featured & latest"}
        </span>

        {(query.trim() || activeFilter !== "all" || sortAlpha) && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSortAlpha(false);
              selectFilter("all");
            }}
            className="text-xs font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-fg"
          >
            Reset
          </button>
        )}
      </div>

      {/* 3-Column Visual Grid */}
      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface px-6 py-20 text-center">
          <p className="text-sm font-medium text-fg">
            No {categoryTitle.toLowerCase()} match your search
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Try a different keyword or clear the active filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              selectFilter("all");
            }}
            className="btn-secondary mt-4 h-8 px-4 text-xs"
          >
            Show all {categoryTitle.toLowerCase()}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((entry, idx) => (
            <CatalogCard
              key={entry.slug}
              slug={entry.slug}
              title={entry.title}
              groupLabel={entry.groupLabel}
              isNew={entry.isNew}
              eager={idx < 6}
            >
              {entry.node}
            </CatalogCard>
          ))}
        </div>
      )}

      {/* Floating Bottom Search / Filter / Sort Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-4">
        <div
          ref={filterRef}
          className="pointer-events-auto relative flex w-full max-w-[500px] items-center gap-1.5 rounded-2xl border border-line-strong bg-surface/90 p-1.5 shadow-[0_16px_48px_rgba(0,0,0,0.14)] backdrop-blur-xl dark:shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
        >
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl px-2.5 py-1.5">
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${categoryTitle.toLowerCase()}...`}
              aria-label={`Search ${categoryTitle.toLowerCase()}`}
              className="min-w-0 flex-1 bg-transparent text-[13px] text-fg outline-none placeholder:text-muted-foreground"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="grid size-5 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
              >
                <X className="size-3" />
              </button>
            )}
          </div>

          <span aria-hidden className="h-5 w-px shrink-0 bg-line" />

          <button
            type="button"
            aria-expanded={filterOpen}
            onClick={() => setFilterOpen((v) => !v)}
            className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-xl px-2.5 text-xs font-medium transition-colors ${
              activeFilter !== "all" || filterOpen
                ? "bg-panel text-fg"
                : "text-muted-foreground hover:bg-panel/60 hover:text-fg"
            }`}
          >
            <SlidersHorizontal className="size-3.5" />
            <span>Filter</span>
            {activeFilter !== "all" && (
              <span className="size-1.5 rounded-full bg-brand-gradient shadow-[0_0_7px_rgba(37,99,235,0.5)]" aria-hidden />
            )}
          </button>

          <button
            type="button"
            aria-pressed={sortAlpha}
            onClick={() => setSortAlpha((v) => !v)}
            title="Sort alphabetically A–Z"
            className={`inline-flex h-8 shrink-0 items-center gap-1 px-2.5 text-xs font-medium transition-colors ${
              sortAlpha
                ? "btn-primary"
                : "rounded-xl text-muted-foreground hover:bg-panel/60 hover:text-fg"
            }`}
          >
            <ArrowDownAZ className="size-3.5" />
            <span>A–Z</span>
          </button>

          {filterOpen && (
            <div
              role="menu"
              aria-label="Filter items"
              className="absolute bottom-full right-0 mb-2.5 w-52 overflow-hidden rounded-2xl border border-line-strong bg-surface/95 p-1.5 shadow-2xl backdrop-blur-xl"
            >
              {filterOptions.map((opt) => {
                const selected = opt.id === activeFilter;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    onClick={() => selectFilter(opt.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                      selected
                        ? "bg-[linear-gradient(180deg,rgba(79,141,255,0.16)_0%,rgba(37,99,235,0.07)_100%)] font-medium text-fg"
                        : "text-muted-foreground hover:bg-panel/60 hover:text-fg"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {selected && <Check className="size-3.5 text-accent" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
