"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronRight, Heart, Monitor, Moon, Sun, X } from "lucide-react";
import { NEW_SLUGS, type NavGroup } from "@/lib/nav";
import { SPONSOR_URL, X_URL } from "@/lib/seo";
import { OdiaUILogo, SearchIcon, SidebarIcon, XIcon } from "./icons";
import { useOpenSearch } from "./site-shell";

const GETTING_STARTED_LINKS = [
  { title: "Overview", href: "/", slug: "__overview" },
  { title: "Installation", href: "/docs/installation", slug: "__installation" },
  { title: "Legal & License", href: "/legal", slug: "__legal" },
];

const THEME_OPTIONS = [
  { id: "system", label: "System theme", icon: Monitor },
  { id: "light", label: "Light theme", icon: Sun },
  { id: "dark", label: "Dark theme", icon: Moon },
] as const;

type SidebarGroup = {
  title: string;
  href?: string;
  links: { title: string; href: string; slug: string }[];
};

function findActiveGroupTitle(groups: SidebarGroup[], activePath: string): string | null {
  for (const group of groups) {
    if (group.links.some((item) => item.href === activePath)) {
      return group.title;
    }
  }
  for (const group of groups) {
    if (group.href === activePath) {
      return group.title;
    }
  }
  return null;
}

/** Persistent navigation sidebar shared across Studio docs, Installation, Legal, and mobile drawers. */
export function StudioSidebar({
  activePath,
  navGroups,
  onCollapseDesktop,
  onCloseMobile,
}: {
  activePath: string;
  navGroups: NavGroup[];
  onCollapseDesktop?: () => void;
  onCloseMobile?: () => void;
}) {
  const { theme, setTheme } = useTheme();
  const openSearch = useOpenSearch();
  const [mounted, setMounted] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const lastScrolledPathRef = useRef<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const baseGroups = useMemo<SidebarGroup[]>(
    () => [
      {
        title: "Getting started",
        links: GETTING_STARTED_LINKS,
      },
      ...navGroups.map((g) => ({
        title: g.title,
        href: g.href,
        links: g.links,
      })),
    ],
    [navGroups],
  );

  const activeGroupTitle = useMemo(
    () => findActiveGroupTitle(baseGroups, activePath),
    [baseGroups, activePath],
  );

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {
      "Getting started": true,
    };
    if (activeGroupTitle) {
      initial[activeGroupTitle] = true;
    }
    return initial;
  });

  // Auto-expand the group containing the active route whenever navigation changes.
  useEffect(() => {
    if (!activeGroupTitle) return;
    setOpenGroups((prev) =>
      prev[activeGroupTitle] ? prev : { ...prev, [activeGroupTitle]: true },
    );
  }, [activeGroupTitle]);

  // Scroll the active link into view once its category is expanded.
  useEffect(() => {
    if (lastScrolledPathRef.current === activePath) return;
    const activeEl = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!activeEl || !navRef.current) return;

    const isInitial = lastScrolledPathRef.current === null;
    lastScrolledPathRef.current = activePath;

    if (isInitial) {
      activeEl.scrollIntoView({ block: "center" });
      return;
    }

    const container = navRef.current;
    const itemRect = activeEl.getBoundingClientRect();
    const boxRect = container.getBoundingClientRect();
    if (itemRect.top < boxRect.top || itemRect.bottom > boxRect.bottom) {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }, [activePath, openGroups]);

  const toggleGroup = (title: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      {/* Top Bar: Brand + Collapse / Close */}
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3">
        <Link
          href="/"
          onClick={onCloseMobile}
          aria-label="odiaui home"
          className="inline-flex items-center rounded-lg py-1 text-fg transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30"
        >
          <OdiaUILogo className="h-6 w-auto" />
        </Link>

        <div className="flex items-center gap-1">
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

      {/* Command Box Search Trigger */}
      <div className="px-4 pb-4">
        <button
          type="button"
          onClick={() => {
            onCloseMobile?.();
            openSearch();
          }}
          aria-label="Open command search (⌘K)"
          className="group flex h-9 w-full items-center justify-between gap-2 rounded-lg border border-line bg-panel/45 px-3 text-[13px] text-muted-foreground transition-colors hover:border-[#4f8dff]/40 hover:bg-surface hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/25"
        >
          <span className="flex min-w-0 items-center gap-2">
            <SearchIcon className="size-3.5 shrink-0" />
            <span className="truncate">Search docs...</span>
          </span>
          <kbd className="shrink-0 rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted-foreground">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Calm, Airy Collapsible Navigation Tree */}
      <nav
        ref={navRef}
        aria-label="Library navigation"
        className="no-scrollbar flex-1 space-y-1.5 overflow-y-auto px-3 pb-6"
      >
        {baseGroups.map((group) => {
          const isOpen = Boolean(openGroups[group.title]);
          const hasActiveChild = group.title === activeGroupTitle;

          return (
            <div key={group.title} className="select-none">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleGroup(group.title)}
                className={`group flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2 text-left text-[13px] font-medium transition-colors hover:bg-panel/50 ${
                  hasActiveChild || isOpen
                    ? "text-fg"
                    : "text-muted-foreground hover:text-fg"
                }`}
              >
                <span className="truncate">{group.title}</span>
                <ChevronRight
                  aria-hidden
                  className={`size-3.5 shrink-0 text-muted-foreground/60 transition-transform duration-150 group-hover:text-fg ${
                    isOpen ? "rotate-90 text-fg/80" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-1 mb-2 ml-2.5 space-y-1 border-l border-line/70 pl-3">
                      {group.links.map((item) => {
                        const active = activePath === item.href;
                        const isNew = NEW_SLUGS.has(item.slug);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={onCloseMobile}
                            aria-current={active ? "page" : undefined}
                            className={`relative flex h-8 items-center justify-between gap-2 rounded-lg px-2.5 text-[13px] transition-colors ${
                              active
                                ? "bg-[linear-gradient(180deg,rgba(79,141,255,0.15)_0%,rgba(37,99,235,0.08)_100%)] font-medium text-fg shadow-[inset_0_0_0_1px_rgba(37,99,235,0.18),inset_0_1px_0_rgba(255,255,255,0.28)] dark:shadow-[inset_0_0_0_1px_rgba(79,141,255,0.24),inset_0_1px_0_rgba(255,255,255,0.06)]"
                                : "text-muted-foreground hover:bg-panel/40 hover:text-fg"
                            }`}
                          >
                            {active && (
                              <span
                                aria-hidden
                                className="absolute -left-[13px] top-1.5 bottom-1.5 w-[2px] rounded-full bg-[linear-gradient(180deg,#4f8dff_0%,#2563eb_100%)] shadow-[0_0_8px_rgba(37,99,235,0.45)]"
                              />
                            )}
                            <span className="truncate">{item.title}</span>
                            {isNew && (
                              <span className="badge-blue shrink-0 px-1.5 py-0.5 text-[10px] font-medium leading-none">
                                New
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Clean, Spacious Sidebar Footer */}
      <div className="border-t border-line px-4 py-3.5">
        <div className="space-y-1">
          <a
            href={SPONSOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onCloseMobile}
            className="group -mx-2 flex h-8 items-center justify-between rounded-lg px-2 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-panel/50 hover:text-fg"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <Heart className="size-3.5 shrink-0 fill-rose-500/20 text-rose-500 transition-transform duration-150 group-hover:scale-110" />
              <span className="truncate">Sponsor on GitHub</span>
            </span>
            <ArrowUpRight className="size-3.5 shrink-0 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-65" />
          </a>

          <a
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onCloseMobile}
            className="group -mx-2 flex h-8 items-center justify-between rounded-lg px-2 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-panel/50 hover:text-fg"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <XIcon className="size-3.5 shrink-0" />
              <span className="truncate">Follow on X</span>
            </span>
            <ArrowUpRight className="size-3.5 shrink-0 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-65" />
          </a>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted-foreground">Theme</span>

          <div
            role="radiogroup"
            aria-label="Color theme"
            className="inline-flex items-center rounded-full border border-line bg-panel/70 p-0.5"
          >
            {THEME_OPTIONS.map(({ id, label, icon: Icon }) => {
              const active = mounted && theme === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={label}
                  title={label}
                  onClick={() => setTheme(id)}
                  className={`grid h-6 w-7 place-items-center rounded-full transition-all ${
                    active
                      ? "bg-surface text-fg shadow-xs ring-1 ring-line"
                      : "text-muted-foreground hover:text-fg"
                  }`}
                >
                  <Icon className="size-3.5" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
