"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Heart, Monitor, Moon, Sun, X } from "lucide-react";
import { CommandBox } from "./command-box";
import { SidebarNav } from "./sidebar";
import { SiteFooter } from "./site-footer";
import { REPO_URL, SPONSOR_URL } from "@/lib/seo";
import {
  BlocksIcon,
  BookIcon,
  BrandMark,
  ChatBubbleIcon,
  ComponentIcon,
  GitHubIcon,
  SearchIcon,
  SidebarIcon,
  TemplatesIcon,
  TypeMotionIcon,
} from "./icons";

export { BrandMark };

const SearchContext = createContext<() => void>(() => {});

export function useOpenSearch() {
  return useContext(SearchContext);
}

const THEME_OPTIONS = [
  { id: "light", label: "Light theme", Icon: Sun },
  { id: "system", label: "System theme", Icon: Monitor },
  { id: "dark", label: "Dark theme", Icon: Moon },
] as const;

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const current = mounted ? (theme ?? "dark") : "dark";

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center rounded-full border border-line bg-panel p-0.5"
    >
      {THEME_OPTIONS.map(({ id, label, Icon }) => {
        const active = mounted && current === id;
        return (
          <button
            key={id}
            type="button"
            aria-label={label}
            aria-pressed={active}
            title={label}
            onClick={() => setTheme(id)}
            className={`grid size-[26px] place-items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30 sm:size-7 ${
              active
                ? "bg-surface text-fg shadow-xs"
                : "text-muted-foreground hover:text-fg"
            }`}
          >
            <Icon className="size-3.5" />
          </button>
        );
      })}
    </div>
  );
}

const MEGA_MENU_ITEMS = [
  {
    href: "/docs/installation",
    title: "Installation",
    desc: "CLI setup & Tailwind v4",
    icon: BookIcon,
  },
  {
    href: "/components",
    title: "Components",
    desc: "Interactive UI primitives",
    icon: ComponentIcon,
  },
  {
    href: "/components?group=ai",
    title: "AI & Chat",
    desc: "Streaming chat & prompts",
    icon: ChatBubbleIcon,
  },
  {
    href: "/components?group=text",
    title: "Text Animations",
    desc: "Motion & canvas text FX",
    icon: TypeMotionIcon,
  },
  {
    href: "/blocks",
    title: "Blocks",
    desc: "Full-section page blocks",
    icon: BlocksIcon,
  },
  {
    href: "/templates",
    title: "Templates",
    desc: "Complete landing pages",
    icon: TemplatesIcon,
  },
];

function DocsMegaDropdown({ currentPath }: { currentPath: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isDocsActive = currentPath.startsWith("/docs/") || currentPath === "/legal";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
          isDocsActive || open
            ? "bg-panel font-medium text-fg"
            : "text-muted-foreground hover:bg-panel/60 hover:text-fg"
        }`}
      >
        <span>Docs</span>
        <ChevronDown
          className={`size-3 opacity-70 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute left-0 top-full z-50 mt-3 w-[440px] overflow-hidden rounded-2xl border border-line-strong bg-surface/95 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
          >
            <div className="grid grid-cols-2 gap-1">
              {MEGA_MENU_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-fg/[0.05]"
                  >
                    <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-fg">{item.title}</div>
                      <div className="truncate text-[11.5px] text-muted-foreground">{item.desc}</div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <Link
              href="/docs/ai-chat-input"
              onClick={() => setOpen(false)}
              className="mt-2.5 flex items-center gap-3 rounded-xl border border-line bg-panel/70 p-2.5 transition-colors hover:border-line-strong hover:bg-panel"
            >
              <span className="icon-tile size-9 shrink-0">
                <ChatBubbleIcon className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[12.5px] font-medium text-fg">
                  AI Chat Input &amp; Suite
                </div>
                <div className="truncate text-[11.5px] text-muted-foreground">
                  Streaming chat primitives ready for shadcn CLI
                </div>
              </div>
              <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const isHome = path === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileOpen(false);
        setCmdOpen((prev) => !prev);
        return;
      }
      if (e.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (e.key === "/" && !target?.closest("input, textarea, [contenteditable]")) {
        e.preventDefault();
        setMobileOpen(false);
        setCmdOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navLinkClass = (href: string) => {
    const active = path === href;
    return `rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
      active
        ? "bg-panel font-medium text-fg"
        : "text-muted-foreground hover:bg-panel/60 hover:text-fg"
    }`;
  };

  return (
    <SearchContext.Provider value={() => setCmdOpen(true)}>
      <div className="flex min-h-dvh flex-col bg-bg text-fg">
        {/* Sticky Production Navbar */}
        <header className="sticky top-0 z-40 w-full border-b border-line bg-bg/85 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/75">
          <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            {/* Left: Brand + Primary Navigation */}
            <div className="flex min-w-0 items-center gap-6">
              <Link
                href="/"
                aria-label="odiaui home"
                className="inline-flex shrink-0 items-center gap-2.5 text-fg transition-opacity hover:opacity-85"
              >
                <span className="grid size-7 place-items-center rounded-lg bg-fg text-bg shadow-xs">
                  <BrandMark className="size-4" />
                </span>
                <span className="text-[15px] font-semibold tracking-tight">odiaui</span>
              </Link>

              <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
                <DocsMegaDropdown currentPath={path} />
                <Link href="/components" className={navLinkClass("/components")}>
                  Components
                </Link>
                <Link href="/blocks" className={navLinkClass("/blocks")}>
                  Blocks
                </Link>
                <Link href="/templates" className={navLinkClass("/templates")}>
                  Templates
                </Link>
              </nav>
            </div>

            {/* Right: Search, Sponsor, GitHub, Theme Switcher, CTA & Sidebar Toggle */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label="Search components and docs"
                className="hidden h-8 items-center gap-2 rounded-full border border-line bg-surface px-3 text-xs text-muted-foreground transition-colors hover:border-line-strong hover:text-fg sm:inline-flex"
              >
                <SearchIcon className="size-3.5 shrink-0" />
                <span className="pr-1.5">Search...</span>
                <kbd className="rounded-full border border-line bg-panel px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted-foreground">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label="Search components and docs"
                className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-panel hover:text-fg sm:hidden"
              >
                <SearchIcon className="size-4" />
              </button>

              <a
                href={SPONSOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sponsor on GitHub"
                title="Sponsor on GitHub"
                className="group inline-flex h-7 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 text-[11.5px] font-medium text-fg transition-colors hover:border-rose-500/35 hover:bg-rose-500/[0.06] sm:h-8 sm:px-3 sm:text-xs"
              >
                <Heart className="size-3 shrink-0 text-rose-500 transition-transform duration-200 group-hover:scale-110 sm:size-3.5" />
                <span>Sponsor</span>
              </a>

              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository"
                title="GitHub"
                className="hidden h-8 items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-xs font-medium text-fg transition-colors hover:border-line-strong hover:bg-panel lg:inline-flex"
              >
                <GitHubIcon className="size-3.5 shrink-0" />
                <span className="hidden xl:inline">GitHub</span>
              </a>

              <div className="hidden lg:inline-flex">
                <ThemeSwitcher />
              </div>

              <Link href="/docs/installation" className="btn-primary hidden h-8 px-3.5 text-xs lg:inline-flex">
                Get Started
              </Link>

              <button
                type="button"
                aria-label="Open sidebar navigation"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
                className="grid size-8 place-items-center rounded-lg text-fg transition-colors hover:bg-panel lg:hidden"
              >
                <SidebarIcon className="size-[18px]" />
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1">
          {isHome ? (
            <main className="min-w-0">{children}</main>
          ) : (
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
              <div className="lg:grid lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-10">
                <aside className="hidden lg:block">
                  <div className="sticky top-14 h-[calc(100dvh-3.5rem)] pt-6 lg:pt-8">
                    <SidebarNav />
                  </div>
                </aside>

                <main className="min-w-0 pb-20 pt-6 lg:pt-8">{children}</main>
              </div>
            </div>
          )}
        </div>

        <SiteFooter />

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setMobileOpen(false)}
                className="absolute inset-0 bg-black/65 backdrop-blur-xs"
              />
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 380, damping: 36 }}
                className="absolute inset-y-0 left-0 flex w-72 flex-col border-r border-line bg-bg px-4 py-4 shadow-2xl"
              >
                <div className="mb-4 flex items-center justify-between">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-2 text-fg"
                  >
                    <span className="grid size-7 place-items-center rounded-lg bg-fg text-bg">
                      <BrandMark className="size-4" />
                    </span>
                    <span className="text-[15px] font-semibold tracking-tight">odiaui</span>
                  </Link>
                  <div className="flex items-center gap-1.5">
                    <ThemeSwitcher />
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      onClick={() => setMobileOpen(false)}
                      className="grid size-8 place-items-center rounded-full border border-line bg-surface text-muted-foreground hover:text-fg"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                </div>
                <div className="min-h-0 flex-1">
                  <SidebarNav
                    onOpenSearch={() => {
                      setMobileOpen(false);
                      setCmdOpen(true);
                    }}
                    onNavigate={() => setMobileOpen(false)}
                  />
                </div>
                <div className="mt-3 space-y-2 border-t border-line pt-3">
                  <Link
                    href="/docs/installation"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary h-9 w-full px-4 text-xs"
                  >
                    Get Started
                  </Link>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={SPONSOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-3 text-xs font-medium text-fg transition-colors hover:border-rose-500/35 hover:bg-rose-500/[0.06]"
                    >
                      <Heart className="size-3.5 text-rose-500" />
                      <span>Sponsor</span>
                    </a>
                    <a
                      href={REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-3 text-xs font-medium text-fg transition-colors hover:border-line-strong hover:bg-panel"
                    >
                      <GitHubIcon className="size-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        <CommandBox open={cmdOpen} onOpenChange={setCmdOpen} />
      </div>
    </SearchContext.Provider>
  );
}
