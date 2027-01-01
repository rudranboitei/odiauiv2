"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { CatalogCard } from "./catalog-card";
import { buttonVariants } from "@/registry/odiaui/components/button";
import {
  CheckDuotoneIcon,
  CloseIcon,
  FilterDuotoneIcon,
  SearchIcon,
  SortDuotoneIcon,
} from "./icons";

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
      { id: "all", label: "All", match: () => true },
      { id: "core", label: "Core UI", match: (e) => !e.tags.includes("Text") },
      { id: "text", label: "Text Animations", match: (e) => e.tags.includes("Text") },
    ];
  }
  if (lower === "blocks") {
    return [
      { id: "all", label: "All", match: () => true },
      { id: "hero", label: "Hero sections", match: (e) => e.tags.includes("Hero") },
      {
        id: "fintech",
        label: "Fintech",
        match: (e) => e.tags.includes("Fintech") || e.title.includes("Fintech"),
      },
      {
        id: "splitly",
        label: "Splitly",
        match: (e) => e.tags.includes("Splitly") || e.title.includes("Splitly"),
      },
    ];
  }
  const uniqueTags = Array.from(new Set(entries.flatMap((e) => e.tags))).filter(
    (t) => t !== "Template" && t !== "Landing",
  );
  return [
    { id: "all", label: "All", match: () => true },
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

const EASE = [0.22, 1, 0.36, 1] as const;

/** Spacious catalog grid with wide frames for Blocks & Templates and subtle micro-animations. */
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
  const reduced = useReducedMotion();
  const lowerCat = categoryTitle.toLowerCase();
  const isWide = lowerCat === "blocks" || lowerCat === "templates";

  const filterOptions = useMemo(
    () => buildFilterOptions(categoryTitle, entries),
    [categoryTitle, entries],
  );

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sortAlpha, setSortAlpha] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!filterOpen) return;
    const onDown = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFilterOpen(false);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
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
    if (lowerCat === "components") {
      router.replace(id === "all" ? "/components" : `/components?group=${id}`, { scroll: false });
    }
  };

  const heading =
    activeFilter !== "all" && currentFilter ? currentFilter.label : categoryTitle;

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <GroupParamReader onChange={handleGroupChange} />
      </Suspense>

      {/* Compact Centered Header */}
      <motion.header
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="mx-auto max-w-[640px] space-y-2.5 text-center"
      >
        <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.04em] text-fg">
          {heading}
        </h1>
        <p className="text-[14.5px] leading-relaxed text-muted-foreground">{description}</p>

        <div className="flex flex-wrap items-center justify-center pt-1.5">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-surface p-1">
            {filterOptions.map((opt) => {
              const selected = opt.id === activeFilter;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => selectFilter(opt.id)}
                  className={`relative h-8 rounded-full px-4 text-[12.5px] font-medium transition-colors ${
                    selected ? "text-white dark:text-[#0b0e0d]" : "text-muted-foreground hover:text-fg"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={`catalog-pill-${lowerCat}`}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0d0d0d] dark:bg-[#f4f6f9]"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.header>

      {/* Wide Spacious Preview Grid */}
      {visible.length === 0 ? (
        <div className="soft-card flex flex-col items-center justify-center px-6 py-20 text-center">
          <p className="text-base font-semibold text-fg">
            No {lowerCat} match your search
          </p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Try a different keyword or clear the active filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              selectFilter("all");
            }}
            className={buttonVariants({ variant: "secondary", size: "sm", className: "mt-5" })}
          >
            Show all {lowerCat}
          </button>
        </div>
      ) : (
        <div
          className={`grid gap-4 ${
            isWide
              ? "grid-cols-1 lg:grid-cols-2"
              : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
          }`}
        >
          {visible.map((entry, idx) => (
            <motion.div
              key={entry.slug}
              initial={reduced || idx > 5 ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE, delay: Math.min(idx * 0.04, 0.24) }}
              whileHover={reduced ? undefined : { y: -2 }}
            >
              <CatalogCard
                slug={entry.slug}
                title={entry.title}
                groupLabel={lowerCat === "components" && entry.groupLabel === "Component" ? "" : entry.groupLabel}
                isNew={entry.isNew}
                eager={idx < 6}
                wide={isWide}
              >
                {entry.node}
              </CatalogCard>
            </motion.div>
          ))}
        </div>
      )}

      {/* Floating Pill Search / Filter / Sort Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-4">
        <div
          ref={filterRef}
          className="pointer-events-auto relative flex w-full max-w-[460px] items-center gap-1.5 rounded-full bg-white/92 p-1.5 shadow-[0_18px_48px_-10px_rgba(15,23,42,0.22),0_0_0_1px_rgba(13,13,13,0.06)] backdrop-blur-xl dark:bg-[#191f2a]/92 dark:shadow-[0_24px_64px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.08)]"
        >
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full px-3.5 py-1.5">
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${lowerCat}...`}
              aria-label={`Search ${lowerCat}`}
              className="min-w-0 flex-1 bg-transparent text-[13px] text-fg outline-none placeholder:text-muted-foreground"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="grid size-5 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
              >
                <CloseIcon className="size-3" />
              </button>
            )}
          </div>

          <button
            type="button"
            aria-expanded={filterOpen}
            onClick={() => setFilterOpen((v) => !v)}
            className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors ${
              activeFilter !== "all" || filterOpen
                ? "bg-panel text-fg"
                : "text-muted-foreground hover:bg-panel hover:text-fg"
            }`}
          >
            <FilterDuotoneIcon className="size-3.5" />
            <span>Filter</span>
          </button>

          <button
            type="button"
            aria-pressed={sortAlpha}
            onClick={() => setSortAlpha((v) => !v)}
            title="Sort alphabetically A–Z"
            className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors ${
              sortAlpha ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900" : "text-muted-foreground hover:bg-panel hover:text-fg"
            }`}
          >
            <SortDuotoneIcon className="size-3.5" />
            <span>A–Z</span>
          </button>

          {filterOpen && (
            <div
              role="menu"
              aria-label="Filter items"
              className="floating-card absolute bottom-full right-0 mb-3 w-52 overflow-hidden p-1.5"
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
                    className={`flex w-full items-center justify-between rounded-full px-3.5 py-2 text-left text-xs transition-colors ${
                      selected
                        ? "bg-accent-soft font-medium text-accent-ink"
                        : "text-muted-foreground hover:bg-panel hover:text-fg"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {selected && <CheckDuotoneIcon className="size-3.5" />}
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
