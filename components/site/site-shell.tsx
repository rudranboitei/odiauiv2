"use client";

import Link from "next/link";
import { buttonVariants } from "@/registry/odiaui/components/button";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { nav } from "@/lib/nav";
import { CommandBox } from "./command-box";
import { ArrowRightIcon, BrandMark, MoonDuotoneIcon, SunDuotoneIcon, OdiaUILogo, SearchIcon, SidebarIcon } from "./icons";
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

const NAV_LINKS = [
  { href: "/components", label: "Components" },
  { href: "/blocks", label: "Blocks" },
  { href: "/templates", label: "Templates" },
  { href: "/docs/installation", label: "Docs" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const isStudio = path.startsWith("/docs/") && path !== "/docs/installation";
  const isHome = path === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [studioSidebarOpen, setStudioSidebarOpen] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [path]);

  // Lock page scroll behind the drawer and close it when the screen grows.
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia(isStudio ? "(min-width: 1024px)" : "(min-width: 768px)");
    const close = () => desktop.matches && setMobileOpen(false);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = overflow;
      desktop.removeEventListener("change", close);
    };
  }, [mobileOpen, isStudio]);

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

  const { resolvedTheme, setTheme } = useTheme();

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
              {studioSidebarOpen && (
                <aside className="hidden w-[268px] shrink-0 border-r border-line/70 lg:block lg:h-full">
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
              {/* Crisp Balanced Navbar */}
              <header
                className={`sticky inset-x-0 top-0 z-40 w-full transition-all duration-300 ${
                  "border-b border-line bg-bg text-fg"
                }`}
              >
                <div className="mx-auto flex h-16 justify-between md:grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 sm:px-8">
                  <div className="flex items-center gap-3">

                    <button
                      type="button"
                      aria-label="Open navigation"
                      aria-expanded={mobileOpen}
                      onClick={() => setMobileOpen(true)}
                      className={`grid size-10 place-items-center rounded-full transition-colors md:hidden ${
                        "bg-surface text-fg hover:bg-panel"
                      }`}
                    >
                      <SidebarIcon className="size-[17px]" />
                    </button>
                    <Link
                      href="/"
                      aria-label="odiaui home"
                      className={`inline-flex shrink-0 items-center rounded-full py-1 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 ${
                        "text-fg focus-visible:ring-accent/40"
                      }`}
                    >
                      <OdiaUILogo className="h-[22px] w-auto sm:h-6" />
                    </Link>
                  </div>

                  <nav
                    aria-label="Primary navigation"
                    className={`hidden items-center gap-1 rounded-full p-1 md:flex ${
                      "bg-surface"
                    }`}
                  >
                    {NAV_LINKS.map((item) => {
                      const active =
                        item.href === "/docs/installation"
                          ? path.startsWith("/docs")
                          : path === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`inline-flex h-10 items-center rounded-full px-4 text-[13px] transition-all ${
                            active
                                ? "bg-bg font-medium text-fg shadow-[0_1px_4px_rgba(13,13,13,0.08)] dark:bg-panel"
                                : "text-muted-foreground hover:text-fg"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </nav>

                  <div className="flex shrink-0 items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setCmdOpen(true)}
                      aria-label="Search components (⌘K)"
                      className={`hidden h-10 items-center gap-2 rounded-full px-3.5 text-[12.5px] font-medium transition-colors md:inline-flex ${
                        "bg-surface text-muted-foreground hover:bg-panel hover:text-fg"
                      }`}
                    >
                      <SearchIcon className="size-3.5" />
                      <span className="hidden lg:inline">Search</span>
                      <kbd
                        className={`rounded-full px-1.5 py-0.5 font-mono text-xs leading-none ${
                          "bg-bg text-muted-foreground"
                        }`}
                      >
                        ⌘K
                      </kbd>
                    </button>

                    <button
                      type="button"
                      aria-label="Toggle color theme"
                      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                      className="grid size-10 place-items-center rounded-full bg-surface text-fg hover:bg-panel"
                    >
                      <MoonDuotoneIcon className="size-5 dark:hidden" />
                      <SunDuotoneIcon className="hidden size-5 dark:block" />
                    </button>

                    <Link
                      href={isHome ? "/components" : "/docs/installation"}
                      className={buttonVariants({ className: "max-sm:hidden" })}
                    >
                      <span>{isHome ? "Browse UI" : "Get started"}</span>
                      <ArrowRightIcon className="size-3.5" />
                    </Link>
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
              <div className={`fixed inset-0 z-[100] ${isStudio ? "lg:hidden" : "md:hidden"}`}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  onClick={() => setMobileOpen(false)}
                  className="absolute inset-0 bg-black/45"
                />
                <motion.aside
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "tween", duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute inset-y-0 w-72 bg-bg shadow-2xl left-0`}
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
