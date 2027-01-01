"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { NEW_SLUGS, type NavGroup } from "@/lib/nav";
import { REPO_URL } from "@/lib/seo";
import {
  BlocksIcon,
  BookIcon,
  ChevronRightIcon,
  CloseIcon,
  ComponentIcon,
  GitHubIcon,
  HomeIcon,
  MoonDuotoneIcon,
  OdiaUILogo,
  PanelCollapseIcon,
  ScaleIcon,
  SearchIcon,
  SunDuotoneIcon,
  TemplatesIcon,
  TypeMotionIcon,
} from "./icons";
import { useOpenSearch } from "./site-shell";

const GETTING_STARTED_LINKS = [
  { title: "Overview", href: "/", slug: "__overview" },
  { title: "Installation", href: "/docs/installation", slug: "__installation" },
  { title: "Legal & License", href: "/legal", slug: "__legal" },
];

type SidebarGroup = {
  title: string;
  href?: string;
  iconKey: "start" | NavGroup["iconKey"];
  links: { title: string; href: string; slug: string }[];
};

function GroupIcon({ iconKey }: { iconKey: SidebarGroup["iconKey"] }) {
  switch (iconKey) {
    case "components":
      return <ComponentIcon className="size-3.5 shrink-0" />;
    case "text":
      return <TypeMotionIcon className="size-3.5 shrink-0" />;
    case "blocks":
      return <BlocksIcon className="size-3.5 shrink-0" />;
    case "templates":
      return <TemplatesIcon className="size-3.5 shrink-0" />;
    default:
      return <BookIcon className="size-3.5 shrink-0" />;
  }
}

function StartLinkIcon({ slug }: { slug: string }) {
  if (slug === "__overview") return <HomeIcon className="size-3.5 shrink-0 opacity-75" />;
  if (slug === "__legal") return <ScaleIcon className="size-3.5 shrink-0 opacity-75" />;
  return <BookIcon className="size-3.5 shrink-0 opacity-75" />;
}

function findActiveGroupTitle(groups: SidebarGroup[], activePath: string): string | null {
  for (const group of groups) {
    if (group.links.some((item) => item.href === activePath)) return group.title;
  }
  for (const group of groups) {
    if (group.href === activePath) return group.title;
  }
  return null;
}

/** Rich, calm navigation sidebar with custom duotone icons, counts, and clean blue active state. */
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
  const { resolvedTheme, setTheme } = useTheme();
  const openSearch = useOpenSearch();
  const [mounted, setMounted] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const lastScrolledPathRef = useRef<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const baseGroups = useMemo<SidebarGroup[]>(
    () => [
      { title: "Getting started", iconKey: "start", links: GETTING_STARTED_LINKS },
      ...navGroups.map((g) => ({
        title: g.title,
        href: g.href,
        iconKey: g.iconKey,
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
    const initial: Record<string, boolean> = { "Getting started": true };
    if (activeGroupTitle) initial[activeGroupTitle] = true;
    return initial;
  });

  useEffect(() => {
    if (!activeGroupTitle) return;
    setOpenGroups((prev) =>
      prev[activeGroupTitle] ? prev : { ...prev, [activeGroupTitle]: true },
    );
  }, [activeGroupTitle]);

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
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      {/* Top Brand Header + Single Collapse Control */}
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3">
        <Link
          href="/"
          onClick={onCloseMobile}
          aria-label="odiaui home"
          className="inline-flex items-center gap-2 rounded-full px-1 py-1 text-fg transition-opacity hover:opacity-80"
        >
          <OdiaUILogo className="h-[21px] w-auto" />
        </Link>

        {onCollapseDesktop && (
          <button
            type="button"
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
            onClick={onCollapseDesktop}
            className="hidden size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-fg lg:grid"
          >
            <PanelCollapseIcon className="size-4" />
          </button>
        )}

        {onCloseMobile && (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onCloseMobile}
            className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-fg lg:hidden"
          >
            <CloseIcon className="size-4" />
          </button>
        )}
      </div>

      {/* Smooth Pill Search Trigger */}
      <div className="px-4 pb-4">
        <button
          type="button"
          onClick={() => {
            onCloseMobile?.();
            openSearch();
          }}
          aria-label="Open command search (⌘K)"
          className="flex h-9 w-full items-center justify-between gap-2 rounded-full bg-surface px-3.5 text-[13px] text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
        >
          <span className="flex min-w-0 items-center gap-2">
            <SearchIcon className="size-3.5 shrink-0" />
            <span className="truncate">Search docs...</span>
          </span>
          <kbd className="rounded-full bg-bg px-2 py-0.5 font-mono text-[10px] leading-none text-muted-foreground">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Rich Collapsible Navigation Tree */}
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
                className={`group flex h-9 w-full items-center justify-between gap-2 rounded-full px-3 text-left text-[13px] font-medium transition-colors hover:bg-surface ${
                  hasActiveChild || isOpen ? "text-fg" : "text-muted-foreground hover:text-fg"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className={hasActiveChild ? "text-accent" : "text-muted-foreground"}>
                    <GroupIcon iconKey={group.iconKey} />
                  </span>
                  <span className="truncate">{group.title}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5">
                  <span className="rounded-full bg-surface px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted-foreground group-hover:bg-bg">
                    {group.links.length}
                  </span>
                  <ChevronRightIcon
                    className={`size-3 text-muted-foreground/60 transition-transform duration-150 ${
                      isOpen ? "rotate-90 text-fg" : ""
                    }`}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-1 mb-2 ml-4 space-y-0.5 border-l border-line pl-2.5">
                      {group.links.map((item) => {
                        const active = activePath === item.href;
                        const isNew = NEW_SLUGS.has(item.slug);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={onCloseMobile}
                            aria-current={active ? "page" : undefined}
                            className={`relative flex h-8 items-center justify-between gap-2 rounded-full px-3 text-[13px] transition-colors ${
                              active
                                ? "bg-[#e8f2fc] font-medium text-[#145f9a] dark:bg-sky-500/15 dark:text-sky-300"
                                : "text-muted-foreground hover:bg-surface hover:text-fg"
                            }`}
                          >
                            {active && (
                              <span
                                aria-hidden
                                className="absolute -left-[11px] top-1/2 h-3.5 w-[2px] -translate-y-1/2 rounded-full bg-accent"
                              />
                            )}
                            <span className="flex min-w-0 items-center gap-2">
                              {group.iconKey === "start" && <StartLinkIcon slug={item.slug} />}
                              <span className="truncate">{item.title}</span>
                            </span>
                            {isNew && (
                              <span className="badge-blue shrink-0 px-1.5 py-0.5 text-[9.5px] leading-none">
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

      {/* Clean Footer Details: Version/MIT + GitHub + Theme Toggle */}
      <div className="mx-3 mb-3 space-y-3 rounded-2xl bg-surface p-3.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-fg">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            <span>v2 · MIT</span>
          </span>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-fg"
          >
            <GitHubIcon className="size-3.5" />
            <span>GitHub</span>
          </a>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-[11.5px] text-muted-foreground">Theme</span>
          <div
            role="radiogroup"
            aria-label="Color theme"
            className="inline-flex items-center rounded-full bg-bg p-0.5"
          >
            <button
              type="button"
              role="radio"
              aria-checked={mounted && resolvedTheme === "light"}
              aria-label="Light theme"
              onClick={() => setTheme("light")}
              className={`grid h-6 w-7 place-items-center rounded-full transition-all ${
                mounted && resolvedTheme === "light"
                  ? "bg-surface text-fg shadow-xs"
                  : "text-muted-foreground hover:text-fg"
              }`}
            >
              <SunDuotoneIcon className="size-3.5" />
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={mounted && resolvedTheme === "dark"}
              aria-label="Dark theme"
              onClick={() => setTheme("dark")}
              className={`grid h-6 w-7 place-items-center rounded-full transition-all ${
                mounted && resolvedTheme === "dark"
                  ? "bg-[#222938] text-fg shadow-xs"
                  : "text-muted-foreground hover:text-fg"
              }`}
            >
              <MoonDuotoneIcon className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
