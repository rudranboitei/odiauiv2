"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { ChevronRight, Moon, Sun, X } from "lucide-react";
import { NEW_SLUGS, type NavGroup } from "@/lib/nav";
import { BrandMark, SearchIcon, SidebarIcon } from "./icons";

const GETTING_STARTED_LINKS = [
  { title: "Overview", href: "/", slug: "__overview" },
  { title: "Installation", href: "/docs/installation", slug: "__installation" },
  { title: "Legal & License", href: "/legal", slug: "__legal" },
];

/** Persistent navigation sidebar shared across Studio docs, Installation, Legal, and mobile drawers. */
export function StudioSidebar({
  activePath,
  navGroups,
  ctaHref = "/components",
  ctaLabel = "Browse All Components",
  onCollapseDesktop,
  onCloseMobile,
}: {
  activePath: string;
  navGroups: NavGroup[];
  ctaHref?: string;
  ctaLabel?: string;
  onCollapseDesktop?: () => void;
  onCloseMobile?: () => void;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const didInitialScrollRef = useRef(false);

  useEffect(() => {
    const activeEl = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!activeEl || !navRef.current) return;

    if (!didInitialScrollRef.current) {
      didInitialScrollRef.current = true;
      activeEl.scrollIntoView({ block: "center" });
      return;
    }

    // Only scroll if active item is actually outside the visible scroll viewport (avoids jump when clicking items).
    const container = navRef.current;
    const itemRect = activeEl.getBoundingClientRect();
    const boxRect = container.getBoundingClientRect();
    if (itemRect.top < boxRect.top || itemRect.bottom > boxRect.bottom) {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }, [activePath]);

  const allGroups = useMemo(() => {
    const base: { title: string; links: { title: string; href: string; slug: string }[] }[] = [
      { title: "Getting started", links: GETTING_STARTED_LINKS },
      ...navGroups.map((g) => ({ title: g.title, links: g.links })),
    ];
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base
      .map((group) => ({
        ...group,
        links: group.links.filter(
          (l) => l.title.toLowerCase().includes(q) || l.slug.toLowerCase().includes(q),
        ),
      }))
      .filter((group) => group.links.length > 0);
  }, [navGroups, query]);

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      {/* Top Bar: Brand + Theme Toggle + Collapse */}
      <div className="flex items-center justify-between gap-2 px-3.5 pt-3.5 pb-2.5">
        <Link
          href="/"
          onClick={onCloseMobile}
          aria-label="odiaui home"
          className="inline-flex items-center gap-2 text-fg transition-opacity hover:opacity-80"
        >
          <span className="icon-tile size-7 rounded-lg">
            <BrandMark className="size-4" />
          </span>
          <span className="text-[14px] font-semibold tracking-tight">odiaui</span>
        </Link>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Toggle color theme"
            title="Toggle theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="grid size-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
          >
            <Sun className="hidden size-3.5 dark:block" />
            <Moon className="size-3.5 dark:hidden" />
          </button>

          {onCollapseDesktop && (
            <button
              type="button"
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              onClick={onCollapseDesktop}
              className="hidden size-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-panel hover:text-fg lg:grid"
            >
              <SidebarIcon className="size-4" />
            </button>
          )}

          {onCloseMobile && (
            <button
              type="button"
              aria-label="Close sidebar"
              onClick={onCloseMobile}
              className="grid size-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-panel hover:text-fg lg:hidden"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>

      {/* Inline Search */}
      <div className="px-3 pb-3">
        <div className="flex h-9 items-center gap-2 rounded-xl border border-line bg-surface px-2.5 transition-colors focus-within:border-line-strong">
          <SearchIcon className="size-3.5 shrink-0 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search library..."
            aria-label="Filter library navigation"
            className="min-w-0 flex-1 bg-transparent text-xs text-fg outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear filter"
              onClick={() => setQuery("")}
              className="grid size-4 place-items-center rounded-full text-muted-foreground hover:text-fg"
            >
              <X className="size-3" />
            </button>
          )}
        </div>
      </div>

      {/* Grouped Navigation Tree */}
      <nav
        ref={navRef}
        aria-label="Library navigation"
        className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-3 pb-4"
      >
        {allGroups.length === 0 ? (
          <p className="px-2 py-6 text-center text-xs text-muted-foreground">
            No matching items
          </p>
        ) : (
          allGroups.map((group) => (
            <div key={group.title} className="space-y-1.5">
              <div className="flex items-center justify-between px-1.5 text-[12px]">
                <span className="font-semibold text-fg">{group.title}</span>
                <span className="font-mono text-[11px] tabular-nums text-muted-foreground/80">
                  {group.links.length}
                </span>
              </div>

              <div className="ml-2 space-y-0.5 border-l border-line pl-2.5">
                {group.links.map((item) => {
                  const active = activePath === item.href;
                  const isNew = NEW_SLUGS.has(item.slug);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onCloseMobile}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[12.5px] transition-colors ${
                        active
                          ? "bg-panel font-medium text-fg shadow-[inset_0_0_0_1px_var(--line)]"
                          : "text-muted-foreground hover:bg-panel/50 hover:text-fg"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span
                          aria-hidden
                          className={`h-px w-2 shrink-0 transition-colors ${
                            active ? "bg-fg" : "bg-line-strong/60 group-hover:bg-muted-foreground"
                          }`}
                        />
                        <span className="truncate">{item.title}</span>
                      </span>
                      {isNew && (
                        <span className="badge-blue shrink-0 px-1.5 py-0.5 text-[9.5px] font-medium leading-none">
                          New
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </nav>

      {/* Bottom Pinned CTA */}
      <div className="border-t border-line p-3">
        <Link
          href={ctaHref}
          onClick={onCloseMobile}
          className="btn-primary h-9 w-full px-3 text-xs"
        >
          <span>{ctaLabel}</span>
          <ChevronRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
