"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { items } from "@/lib/registry";
import { CategoryIcon, DocsIcon, GitHubIcon, SearchIcon, XIcon } from "./icons";

type FilterKind = "all" | "component" | "block" | "template" | "page";

type CommandEntry = {
  id: string;
  title: string;
  subtitle: string;
  group: "Pages" | "Components" | "Blocks" | "Templates" | "Actions";
  kind: Exclude<FilterKind, "all"> | "action";
  keywords: string;
  badge?: string;
  href?: string;
  external?: boolean;
  run?: () => void;
};

const FILTERS: { id: FilterKind; label: string }[] = [
  { id: "all", label: "all" },
  { id: "component", label: "components" },
  { id: "block", label: "blocks" },
  { id: "template", label: "templates" },
  { id: "page", label: "docs" },
];

const STATIC_PAGES: Omit<CommandEntry, "run">[] = [
  {
    id: "page-overview",
    title: "Overview",
    subtitle: "Browse featured components, blocks, and templates",
    group: "Pages",
    kind: "page",
    keywords: "home index overview start",
    badge: "/",
    href: "/",
  },
  {
    id: "page-installation",
    title: "Installation",
    subtitle: "Install via shadcn CLI or copy source directly",
    group: "Pages",
    kind: "page",
    keywords: "install setup cli tailwind shadcn docs",
    badge: "docs",
    href: "/docs/installation",
  },
  {
    id: "page-components",
    title: "Components",
    subtitle: "Interactive micro-UI primitives & tactile controls",
    group: "Pages",
    kind: "page",
    keywords: "components ui catalog primitives",
    badge: "catalog",
    href: "/components",
  },
  {
    id: "page-blocks",
    title: "Blocks",
    subtitle: "Full-section hero, pricing, FAQ, and feature blocks",
    group: "Pages",
    kind: "page",
    keywords: "blocks sections landing marketing",
    badge: "catalog",
    href: "/blocks",
  },
  {
    id: "page-templates",
    title: "Templates",
    subtitle: "Complete multi-section production templates",
    group: "Pages",
    kind: "page",
    keywords: "templates landing pages full",
    badge: "catalog",
    href: "/templates",
  },
  {
    id: "page-legal",
    title: "Legal & License",
    subtitle: "MIT open-source license, brand rules, and zero-tracking privacy",
    group: "Pages",
    kind: "page",
    keywords: "legal license mit privacy terms copyright",
    badge: "mit",
    href: "/legal",
  },
];

function EntryIcon({ entry }: { entry: CommandEntry }) {
  if (entry.kind === "page") return <DocsIcon className="size-3.5 shrink-0" />;
  if (entry.kind === "action") {
    if (entry.id === "action-github") return <GitHubIcon className="size-3.5 shrink-0" />;
    if (entry.id === "action-x") return <XIcon className="size-3.5 shrink-0" />;
    return (
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="size-3.5 shrink-0 fill-none stroke-current"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="8" cy="8" r="3" />
        <path d="M8 2v1.25M8 12.75V14M2 8h1.25M12.75 8H14M3.75 3.75l.9.9M11.35 11.35l.9.9M3.75 12.25l.9-.9M11.35 4.65l.9-.9" />
      </svg>
    );
  }
  return <CategoryIcon category={entry.kind} className="size-3.5 shrink-0" />;
}

function scoreMatch(entry: CommandEntry, q: string): number {
  if (!q) return 1;
  const title = entry.title.toLowerCase();
  const sub = entry.subtitle.toLowerCase();
  const kw = entry.keywords.toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);
  const haystack = `${title} ${sub} ${kw}`;
  if (!terms.every((t) => haystack.includes(t))) return 0;
  if (title === q) return 100;
  if (title.startsWith(q)) return 80;
  if (title.includes(q)) return 60;
  if (kw.includes(q)) return 40;
  return 20;
}

/** Architectural command palette for searching registry items, docs pages, and quick actions. */
export function CommandBox({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterKind>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setFilter("all");
    setActiveIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const entries = useMemo<CommandEntry[]>(() => {
    const isDark = resolvedTheme === "dark";
    const registryEntries: CommandEntry[] = items.map((item) => ({
      id: `item-${item.slug}`,
      title: item.title,
      subtitle: item.text,
      group:
        item.category === "component"
          ? "Components"
          : item.category === "block"
            ? "Blocks"
            : "Templates",
      kind: item.category,
      keywords: `${item.slug} ${item.category} ${item.tags.join(" ")}`,
      badge: item.category,
      href: `/docs/${item.slug}`,
    }));

    const actions: CommandEntry[] = [
      {
        id: "action-theme",
        title: isDark ? "Switch to Light mode" : "Switch to Dark mode",
        subtitle: "Toggle site color appearance",
        group: "Actions",
        kind: "action",
        keywords: "theme dark light mode toggle appearance",
        badge: "theme",
        run: () => setTheme(isDark ? "light" : "dark"),
      },
      {
        id: "action-github",
        title: "GitHub (@rudranboitei)",
        subtitle: "View source and repositories on GitHub",
        group: "Actions",
        kind: "action",
        keywords: "github repo code source rudranboitei",
        badge: "external",
        href: "https://github.com/rudranboitei",
        external: true,
      },
      {
        id: "action-x",
        title: "Follow on X (@rudranboitei)",
        subtitle: "Updates and new releases on X",
        group: "Actions",
        kind: "action",
        keywords: "x twitter social follow rudranboitei",
        badge: "external",
        href: "https://x.com/rudranboitei",
        external: true,
      },
    ];

    return [...STATIC_PAGES, ...registryEntries, ...actions];
  }, [resolvedTheme, setTheme]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = entries.filter((entry) => {
      if (filter !== "all" && entry.kind !== filter) return false;
      return scoreMatch(entry, q) > 0;
    });
    if (!q) return filtered;
    return [...filtered].sort((a, b) => scoreMatch(b, q) - scoreMatch(a, q));
  }, [entries, filter, query]);

  const grouped = useMemo(() => {
    const order: CommandEntry["group"][] = ["Pages", "Components", "Blocks", "Templates", "Actions"];
    return order
      .map((group) => ({
        group,
        items: results.filter((item) => item.group === group),
      }))
      .filter((section) => section.items.length > 0);
  }, [results]);

  const flatResults = useMemo(() => grouped.flatMap((section) => section.items), [grouped]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, filter]);

  useEffect(() => {
    if (!open || flatResults.length === 0) return;
    const clamped = Math.min(activeIndex, flatResults.length - 1);
    const activeId = flatResults[clamped]?.id;
    if (!activeId) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-cmd-id="${activeId}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, flatResults, open]);

  const execute = (entry: CommandEntry) => {
    onOpenChange(false);
    if (entry.run) {
      entry.run();
      return;
    }
    if (entry.href) {
      if (entry.external) {
        window.open(entry.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(entry.href);
      }
    }
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onOpenChange(false);
      return;
    }
    if (flatResults.length === 0) return;
    if (e.key === "ArrowDown" || (e.ctrlKey && e.key === "n")) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatResults.length);
    } else if (e.key === "ArrowUp" || (e.ctrlKey && e.key === "p")) {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatResults.length) % flatResults.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(flatResults.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = flatResults[Math.min(activeIndex, flatResults.length - 1)];
      if (target) execute(target);
    }
  };

  if (!mounted) return null;

  const indexMap = new Map<string, number>();
  flatResults.forEach((item, idx) => indexMap.set(item.id, idx));

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command search"
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative z-[1] ml-1 w-full max-w-[560px]"
          >
            {/* Signature architectural hatch offset layer */}
            <div
              aria-hidden
              className="bg-arch-hatch pointer-events-none absolute -bottom-[5px] -left-[5px] right-[5px] top-[5px] rounded-[10px] border border-line"
            />

            <div className="relative z-[1] overflow-hidden rounded-[10px] border border-line bg-surface shadow-2xl">
              {/* Dot-grid search input header */}
              <div className="bg-dot-grid flex items-center gap-2.5 border-b border-line px-3.5 py-3">
                <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKeyDown}
                  placeholder="search components, blocks, docs..."
                  aria-label="Search command box"
                  className="min-w-0 flex-1 bg-transparent font-mono text-[13px] text-fg outline-none placeholder:text-muted-foreground/80"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    className="grid size-5 place-items-center rounded border border-line bg-surface font-mono text-xs text-muted-foreground transition-colors hover:text-fg"
                  >
                    ×
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close command box"
                  className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:text-fg"
                >
                  esc
                </button>
              </div>

              {/* Category filter strip */}
              <div className="flex items-center gap-1 overflow-x-auto border-b border-line bg-panel/50 px-3 py-1.5">
                {FILTERS.map((f) => {
                  const selected = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setFilter(f.id);
                        inputRef.current?.focus();
                      }}
                      className={`shrink-0 rounded-[5px] border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                        selected
                          ? "border-line bg-surface font-medium text-fg shadow-[0_1px_0_rgba(0,0,0,0.03)]"
                          : "border-transparent text-muted-foreground hover:text-fg"
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              {/* Results list */}
              <div ref={listRef} className="max-h-[min(56vh,380px)] overflow-y-auto p-2">
                {grouped.length === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-1.5 px-4 py-10 text-center">
                    <span className="font-mono text-xs text-fg">
                      no results for &ldquo;{query.trim()}&rdquo;
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      try another keyword or switch category filter
                    </span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {grouped.map((section) => (
                      <div key={section.group} className="space-y-1">
                        <div className="flex items-center justify-between px-2 py-0.5">
                          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                            {section.group}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {section.items.length}
                          </span>
                        </div>
                        <div className="space-y-0.5">
                          {section.items.map((entry) => {
                            const idx = indexMap.get(entry.id) ?? 0;
                            const isActive = idx === activeIndex;
                            return (
                              <button
                                key={entry.id}
                                type="button"
                                data-cmd-id={entry.id}
                                onMouseEnter={() => setActiveIndex(idx)}
                                onClick={() => execute(entry)}
                                className={`flex w-full items-center justify-between gap-3 rounded-md border px-2.5 py-2 text-left transition-colors ${
                                  isActive
                                    ? "border-line bg-panel/85 text-fg"
                                    : "border-transparent text-muted-foreground hover:bg-panel/50 hover:text-fg"
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <span
                                    className={`grid size-6 shrink-0 place-items-center rounded-[5px] border ${
                                      isActive
                                        ? "border-line bg-surface text-fg"
                                        : "border-line/70 bg-panel/60 text-muted-foreground"
                                    }`}
                                  >
                                    <EntryIcon entry={entry} />
                                  </span>
                                  <div className="min-w-0">
                                    <div className="truncate text-[12.5px] font-medium text-fg">
                                      {entry.title}
                                    </div>
                                    <div className="truncate text-[11px] text-muted-foreground">
                                      {entry.subtitle}
                                    </div>
                                  </div>
                                </div>

                                <div className="flex shrink-0 items-center gap-1.5">
                                  {entry.badge && (
                                    <span className="hidden rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
                                      {entry.badge}
                                    </span>
                                  )}
                                  {isActive && (
                                    <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg">
                                      {entry.external ? "↗" : "↵"}
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Architectural footer bar */}
              <div className="flex items-center justify-between gap-3 border-t border-line bg-panel/50 px-3.5 py-2 font-mono text-[10.5px] text-muted-foreground">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <kbd className="rounded border border-line bg-surface px-1 py-0.5 text-[10px] text-fg">
                      ↑↓
                    </kbd>
                    <span>navigate</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <kbd className="rounded border border-line bg-surface px-1 py-0.5 text-[10px] text-fg">
                      ↵
                    </kbd>
                    <span>open</span>
                  </span>
                  <span className="hidden items-center gap-1 sm:inline-flex">
                    <kbd className="rounded border border-line bg-surface px-1 py-0.5 text-[10px] text-fg">
                      ⌘K
                    </kbd>
                    <span>toggle</span>
                  </span>
                </div>
                <span>
                  {flatResults.length} {flatResults.length === 1 ? "result" : "results"}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
