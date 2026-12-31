"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Heart, Moon, Sun } from "lucide-react";
import { nav } from "@/lib/nav";
import { REPO_URL, SPONSOR_URL } from "@/lib/seo";
import { CommandBox } from "./command-box";
import { BrandMark, GitHubIcon, OdiaUILogo, SearchIcon, SidebarIcon } from "./icons";
import { SiteFooter } from "./site-footer";
import { StudioSidebar } from "./studio-sidebar";

export { BrandMark, OdiaUILogo };

const SearchContext = createContext<() => void>(() => {});

export function useOpenSearch() {
  return useContext(SearchContext);
}

type StudioSidebarContextValue = {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  openMobileSidebar: () => void;
};

const StudioSidebarContext = createContext<StudioSidebarContextValue>({
  sidebarOpen: true,
  setSidebarOpen: () => {},
  openMobileSidebar: () => {},
});

export function useStudioSidebar() {
  return useContext(StudioSidebarContext);
}

function ThemeToggleButton() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      title="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid size-8 place-items-center rounded-full border border-line bg-surface text-muted-foreground transition-colors hover:border-[#4f8dff]/40 hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30"
    >
      <Sun className="hidden size-3.5 dark:block" />
      <Moon className="size-3.5 dark:hidden" />
    </button>
  );
}

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/components", label: "Components" },
  { href: "/blocks", label: "Blocks" },
  { href: "/templates", label: "Templates" },
  { href: "/docs/installation", label: "Docs" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const isStudio = path.startsWith("/docs/") || path === "/legal";
  const isHome = path === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [studioSidebarOpen, setStudioSidebarOpen] = useState(true);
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

  return (
    <MotionConfig reducedMotion="user">
      <SearchContext.Provider value={() => setCmdOpen(true)}>
        <StudioSidebarContext.Provider
          value={{
            sidebarOpen: studioSidebarOpen,
            setSidebarOpen: setStudioSidebarOpen,
            openMobileSidebar: () => setMobileOpen(true),
          }}
        >
          {isStudio ? (
            <div className="flex min-h-dvh flex-col bg-bg text-fg lg:h-dvh lg:flex-row lg:overflow-hidden">
              {/* Persistent Desktop Studio Sidebar (never unmounts across /docs/* & /legal) */}
              {studioSidebarOpen && (
                <aside className="hidden w-[268px] shrink-0 border-r border-line lg:block lg:h-full">
                  <StudioSidebar
                    activePath={path}
                    navGroups={nav}
                    onCollapseDesktop={() => setStudioSidebarOpen(false)}
                  />
                </aside>
              )}

              <div className="flex min-w-0 flex-1 flex-col lg:h-full lg:overflow-hidden">
                {children}
              </div>
            </div>
          ) : (
            <div className="flex min-h-dvh flex-col bg-bg text-fg">
              {/* Clean Minimal Navbar */}
              <header className="sticky top-0 z-40 w-full border-b border-line bg-bg/85 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/75">
                <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                  <div className="flex min-w-0 items-center gap-6">
                    <Link
                      href="/"
                      aria-label="odiaui home"
                      className="inline-flex shrink-0 items-center rounded-lg py-1 text-fg transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30"
                    >
                      <OdiaUILogo className="h-6 w-auto sm:h-7" />
                    </Link>

                    <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
                      {NAV_LINKS.map((item) => {
                        const active = path === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`relative inline-flex items-center px-3 py-1.5 text-[13px] transition-colors ${
                              active
                                ? "font-medium text-fg"
                                : "text-muted-foreground hover:text-fg"
                            }`}
                          >
                            {item.label}
                            {active && (
                              <span
                                aria-hidden
                                className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-brand-gradient"
                              />
                            )}
                          </Link>
                        );
                      })}
                    </nav>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setCmdOpen(true)}
                      aria-label="Open command search (⌘K)"
                      title="Command search (⌘K)"
                      className="hidden h-8 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 text-xs text-muted-foreground transition-colors hover:border-[#4f8dff]/40 hover:text-fg md:inline-flex"
                    >
                      <SearchIcon className="size-3.5 shrink-0" />
                      <kbd className="font-mono text-[10px] leading-none">⌘K</kbd>
                    </button>

                    <a
                      href={SPONSOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Sponsor on GitHub"
                      title="Sponsor on GitHub"
                      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 text-xs font-medium text-fg transition-colors hover:border-rose-500/35 hover:bg-rose-500/[0.06]"
                    >
                      <Heart className="size-3.5 fill-rose-500/15 text-rose-500" />
                      <span className="hidden lg:inline">Sponsor</span>
                    </a>

                    <a
                      href={REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub repository"
                      title="GitHub"
                      className="inline-flex size-8 items-center justify-center rounded-full border border-line bg-surface text-fg transition-colors hover:border-[#4f8dff]/40 hover:bg-panel"
                    >
                      <GitHubIcon className="size-3.5" />
                    </a>

                    <div className="hidden md:inline-flex">
                      <ThemeToggleButton />
                    </div>

                    {isHome && (
                      <Link
                        href="/docs/installation"
                        className="btn-primary h-8 shrink-0 px-3.5 text-xs"
                      >
                        Get started
                      </Link>
                    )}

                    <button
                      type="button"
                      aria-label="Open navigation"
                      aria-expanded={mobileOpen}
                      onClick={() => setMobileOpen(true)}
                      className="grid size-8 place-items-center rounded-lg text-fg transition-colors hover:bg-panel md:hidden"
                    >
                      <SidebarIcon className="size-[18px]" />
                    </button>
                  </div>
                </div>
              </header>

              <main className="min-w-0 flex-1">{children}</main>

              <SiteFooter />
            </div>
          )}

          {/* Unified Mobile Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <div className={`fixed inset-0 z-50 ${isStudio ? "lg:hidden" : "md:hidden"}`}>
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
                  className="absolute inset-y-0 left-0 w-72 border-r border-line bg-bg shadow-2xl"
                >
                  <StudioSidebar
                    activePath={path}
                    navGroups={nav}
                    onCloseMobile={() => setMobileOpen(false)}
                  />
                </motion.aside>
              </div>
            )}
          </AnimatePresence>

          <CommandBox open={cmdOpen} onOpenChange={setCmdOpen} />
        </StudioSidebarContext.Provider>
      </SearchContext.Provider>
    </MotionConfig>
  );
}
