"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { CommandBox } from "./command-box";
import { SidebarNav } from "./sidebar";
import {
  BlocksIcon,
  BookIcon,
  ChatBubbleIcon,
  ComponentIcon,
  GitHubIcon,
  SearchIcon,
  TemplatesIcon,
  TypeMotionIcon,
} from "./icons";

const SearchContext = createContext<() => void>(() => {});

export function useOpenSearch() {
  return useContext(SearchContext);
}

export function BrandMark({ className = "size-4 shrink-0" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="3.2" />
      <rect x="10.25" y="10.25" width="3.5" height="3.5" rx="1" fill="currentColor" opacity="0.65" />
    </svg>
  );
}

function ThemeToggleButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="grid size-8 place-items-center rounded-full border border-line bg-surface text-muted-foreground transition-colors hover:border-line-strong hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
    >
      {mounted ? isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
    </button>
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
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const isDocsActive = currentPath.startsWith("/docs/") || currentPath === "/legal";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
          isDocsActive || open ? "font-medium text-fg" : "text-muted-foreground hover:text-fg"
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
                    className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-panel/80"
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
              href="/docs/inky-chat"
              onClick={() => setOpen(false)}
              className="mt-2.5 flex items-center gap-3 rounded-xl border border-line bg-bg/70 p-2.5 transition-colors hover:border-line-strong hover:bg-panel/60"
            >
              <span className="icon-tile size-9 shrink-0">
                <ChatBubbleIcon className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[12.5px] font-medium text-fg">
                  Inky Chat &amp; AI Suite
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
      active ? "font-medium text-fg" : "text-muted-foreground hover:text-fg"
    }`;
  };

  return (
    <SearchContext.Provider value={() => setCmdOpen(true)}>
      <div className="min-h-dvh bg-bg text-fg">
        {/* Sticky Floating Pill Navbar */}
        <header className="sticky top-0 z-40 pt-3.5">
          <div className="mx-auto flex max-w-[1360px] items-center justify-center px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
            <div className="hidden lg:block" />

            {/* Desktop Centered Floating Pill */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 rounded-full border border-line bg-surface/95 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:shadow-[0_12px_36px_rgba(0,0,0,0.5)] lg:inline-flex"
            >
              <DocsMegaDropdown currentPath={path} />
              <Link href="/components" className={navLinkClass("/components")}>
                Components
              </Link>
              <Link
                href="/"
                aria-label="odiaui home"
                className="mx-1 inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-1.5 text-[13px] font-semibold tracking-tight text-bg shadow-xs transition-opacity hover:opacity-90"
              >
                <BrandMark className="size-3.5" />
                <span>odiaui</span>
              </Link>
              <Link href="/blocks" className={navLinkClass("/blocks")}>
                Blocks
              </Link>
              <Link href="/templates" className={navLinkClass("/templates")}>
                Templates
              </Link>
            </nav>

            {/* Mobile Centered Pill */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/95 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:shadow-[0_12px_36px_rgba(0,0,0,0.5)] lg:hidden">
              <Link
                href="/"
                aria-label="odiaui home"
                className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-1.5 text-[13px] font-semibold tracking-tight text-bg"
              >
                <BrandMark className="size-3.5" />
                <span>odiaui</span>
              </Link>
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label="Search components and docs"
                className="grid size-8 place-items-center rounded-full border border-line bg-panel text-muted-foreground transition-colors hover:text-fg"
              >
                <SearchIcon className="size-3.5" />
              </button>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
                className="grid size-8 place-items-center rounded-full border border-line bg-panel text-fg transition-colors hover:border-line-strong"
              >
                <Menu className="size-4" />
              </button>
            </div>

            {/* Right desktop utilities */}
            <div className="hidden items-center justify-end gap-2 lg:flex">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label="Open command search"
                className="inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface px-3 text-xs text-muted-foreground transition-colors hover:border-line-strong hover:text-fg"
              >
                <SearchIcon className="size-3.5" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="rounded bg-panel px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  ⌘K
                </kbd>
              </button>
              <a
                href="https://github.com/rudranboitei/odiauiv2"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository"
                title="GitHub"
                className="grid size-8 place-items-center rounded-full border border-line bg-surface text-muted-foreground transition-colors hover:border-line-strong hover:text-fg"
              >
                <GitHubIcon className="size-3.5" />
              </a>
              <ThemeToggleButton />
            </div>
          </div>
        </header>

        {isHome ? (
          <main className="min-w-0">{children}</main>
        ) : (
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-10">
              <aside className="hidden lg:block">
                <div className="sticky top-20 h-[calc(100dvh-5.5rem)] pt-6 lg:pt-8">
                  <SidebarNav onOpenSearch={() => setCmdOpen(true)} />
                </div>
              </aside>

              <main className="min-w-0 pb-20 pt-6 lg:pt-8">{children}</main>
            </div>
          </div>
        )}

        {/* Minimal Footer */}
        <footer className="border-t border-line bg-surface/40">
          <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5">
              <BrandMark className="size-4 text-fg" />
              <span>
                <strong className="font-medium text-fg">odiaui</strong> · Built by{" "}
                <a
                  href="https://github.com/rudranboitei"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg hover:underline"
                >
                  @rudranboitei
                </a>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/docs/installation" className="hover:text-fg">
                Installation
              </Link>
              <Link href="/components" className="hover:text-fg">
                Components
              </Link>
              <Link href="/blocks" className="hover:text-fg">
                Blocks
              </Link>
              <Link href="/templates" className="hover:text-fg">
                Templates
              </Link>
              <Link href="/legal" className="hover:text-fg">
                MIT License
              </Link>
              <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                llms.txt
              </a>
            </div>
          </div>
        </footer>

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
                    className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3 py-1 text-xs font-semibold text-bg"
                  >
                    <BrandMark className="size-3.5" />
                    <span>odiaui</span>
                  </Link>
                  <div className="flex items-center gap-1.5">
                    <ThemeToggleButton />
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
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        <CommandBox open={cmdOpen} onOpenChange={setCmdOpen} />
      </div>
    </SearchContext.Provider>
  );
}
