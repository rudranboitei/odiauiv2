"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/lib/nav";
import { CategoryIcon, GitHubIcon, XIcon } from "./icons";

function MenuIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-none stroke-current" strokeWidth={1.6} strokeLinecap="round">
      <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h7.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-none stroke-current" strokeWidth={1.6} strokeLinecap="round">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="2.75" />
      <path d="M8 1.75v1.25M8 13v1.25M3.58 3.58l.88.88M11.54 11.54l.88.88M1.75 8H3M13 8h1.25M3.58 12.42l.88-.88M11.54 4.46l.88-.88" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M13.25 9.85A5.5 5.5 0 0 1 6.15 2.75a5.5 5.5 0 1 0 7.1 7.1Z" />
    </svg>
  );
}

function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div
      role="group"
      aria-label="Theme"
      className="inline-flex items-center gap-0.5 rounded-md border border-line bg-panel p-0.5"
    >
      <button
        type="button"
        aria-label="Light mode"
        aria-pressed={mounted ? !isDark : undefined}
        onClick={() => setTheme("light")}
        className={`grid size-6 place-items-center rounded-[5px] border transition-all ${
          mounted && !isDark
            ? "border-line bg-surface text-fg shadow-[0_1px_0_rgba(0,0,0,0.03)]"
            : "border-transparent text-muted hover:text-fg"
        }`}
      >
        <SunIcon />
      </button>
      <button
        type="button"
        aria-label="Dark mode"
        aria-pressed={mounted ? isDark : undefined}
        onClick={() => setTheme("dark")}
        className={`grid size-6 place-items-center rounded-[5px] border transition-all ${
          mounted && isDark
            ? "border-line bg-surface text-fg shadow-[0_1px_0_rgba(0,0,0,0.03)]"
            : "border-transparent text-muted hover:text-fg"
        }`}
      >
        <MoonIcon />
      </button>
    </div>
  );
}

function Menu({ searchRef, idPrefix }: { searchRef?: React.Ref<HTMLInputElement>; idPrefix: string }) {
  const path = usePathname();
  const [query, setQuery] = useState("");
  const [closed, setClosed] = useState<string[]>([]);
  const q = query.trim().toLowerCase();

  const NavItem = ({ href, label }: { href: string; label: string }) => {
    const active = path === href;
    return (
      <Link
        href={href}
        className={`relative flex items-center justify-between rounded-md px-2.5 py-1.5 text-[12.5px] transition-colors ${
          active ? "font-medium text-fg" : "text-muted hover:bg-panel/60 hover:text-fg"
        }`}
      >
        {active && (
          <motion.span
            layoutId={`${idPrefix}-active`}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="absolute inset-0 rounded-md border border-line bg-panel/80 shadow-[0_1px_0_rgba(0,0,0,0.02)]"
            aria-hidden
          />
        )}
        <span className="relative z-[1] truncate">{label}</span>
        {active && <span className="relative z-[1] size-1.5 shrink-0 rounded-full bg-fg" aria-hidden />}
      </Link>
    );
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Search bar */}
      <div className="border-b border-line p-3">
        <div className="relative flex items-center">
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="pointer-events-none absolute left-2.5 size-3.5 fill-none stroke-muted"
            strokeWidth={1.6}
            strokeLinecap="round"
          >
            <circle cx="7" cy="7" r="4.5" />
            <path d="M10.5 10.5L14 14" />
          </svg>
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="search..."
            aria-label="Search components"
            className="w-full rounded-md border border-line bg-panel/60 py-1.5 pl-8 pr-8 font-mono text-[11.5px] text-fg outline-none transition-colors placeholder:text-muted/80 focus:border-fg/35 focus:bg-surface"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-2 rounded px-1 font-mono text-xs text-muted hover:text-fg"
            >
              ×
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-2 rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted">
              /
            </kbd>
          )}
        </div>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 space-y-4 overflow-y-auto p-3">
        <div className="space-y-0.5">
          <NavItem href="/" label="Overview" />
          <NavItem href="/docs/installation" label="Installation" />
        </div>

        {nav.map((group) => {
          const links = group.links.filter((l) => l.title.toLowerCase().includes(q));
          const groupMatches = group.title.toLowerCase().includes(q);
          if (!links.length && !groupMatches) return null;
          const shown = q !== "" || !closed.includes(group.title);
          return (
            <div key={group.title} className="space-y-1.5">
              <div className="flex items-center justify-between px-1.5">
                <Link
                  href={group.href}
                  className={`inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] transition-colors ${
                    path === group.href ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  <CategoryIcon category={group.title} className="size-3 shrink-0 opacity-75" />
                  <span>{group.title}</span>
                </Link>
                <div className="flex items-center gap-1">
                  <span className="font-mono text-[10px] text-muted">{group.links.length}</span>
                  <button
                    type="button"
                    aria-label={`Toggle ${group.title}`}
                    aria-expanded={shown}
                    className="grid size-5 place-items-center rounded border border-transparent text-muted transition-colors hover:border-line hover:bg-panel hover:text-fg"
                    onClick={() =>
                      setClosed(shown ? [...closed, group.title] : closed.filter((t) => t !== group.title))
                    }
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 16 16"
                      className={`size-3 fill-none stroke-current transition-transform duration-200 ${shown ? "rotate-0" : "-rotate-90"}`}
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4.5 6.5L8 10l3.5-3.5" />
                    </svg>
                  </button>
                </div>
              </div>
              <AnimatePresence initial={false}>
                {shown && links.length > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="ml-2 space-y-0.5 border-l border-line pl-2">
                      {links.map((l) => (
                        <NavItem key={l.href} href={l.href} label={l.title} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Architectural footer bar */}
      <div className="flex items-center justify-between gap-2 border-t border-line bg-panel/50 px-3 py-2.5 text-xs">
        <ThemeSwitch />
        <div
          role="group"
          aria-label="Social links"
          className="inline-flex items-center gap-0.5 rounded-md border border-line bg-panel p-0.5"
        >
          <a
            href="https://github.com/rudranboitei"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (@rudranboitei)"
            title="GitHub"
            className="grid size-6 place-items-center rounded-[5px] border border-transparent text-muted transition-colors hover:border-line hover:bg-surface hover:text-fg"
          >
            <GitHubIcon className="size-3.5 shrink-0" />
          </a>
          <a
            href="https://x.com/rudranboitei"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow @rudranboitei on X"
            title="X (@rudranboitei)"
            className="grid size-6 place-items-center rounded-[5px] border border-transparent text-muted transition-colors hover:border-line hover:bg-surface hover:text-fg"
          >
            <XIcon className="size-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const search = useRef<HTMLInputElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "/" || (e.target as HTMLElement).closest("input, textarea")) return;
      if (!search.current?.offsetParent) return;
      e.preventDefault();
      search.current.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const brand = (
    <Link href="/" className="inline-flex items-center gap-2" aria-label="odiaui home">
      <img
        src="/logo.svg"
        alt="odiaui"
        width={460}
        height={140}
        className="h-[18px] w-auto dark:hidden"
      />
      <img
        src="/logo-white.svg"
        alt="odiaui"
        width={460}
        height={140}
        className="hidden h-[18px] w-auto dark:block"
      />
    </Link>
  );

  return (
    <>
      {/* Desktop: hatched-offset architectural sidebar rail */}
      <aside className="sticky top-0 z-30 hidden h-dvh py-10 lg:block">
        <div className="relative h-full ml-1">
          <div
            aria-hidden
            className="bg-arch-hatch pointer-events-none absolute -bottom-[5px] -left-[5px] right-[5px] top-[5px] rounded-[10px] border border-line"
          />
          <div className="relative z-[1] flex h-full flex-col overflow-hidden rounded-[10px] border border-line bg-surface">
            <div className="bg-dot-grid flex items-center justify-between border-b border-line px-3.5 py-3">
              {brand}
              <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted">
                v2
              </span>
            </div>
            <div className="min-h-0 flex-1">
              <Menu searchRef={search} idPrefix="desktop" />
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile: frosted header with icon theme toggle & menu icon */}
      <header className="sticky top-0 z-40 -mx-4 flex items-center justify-between border-b border-line bg-bg/90 px-4 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
        {brand}
        <div className="flex items-center gap-2">
          <ThemeSwitch />
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="grid size-8 place-items-center rounded-md border border-line bg-surface text-fg transition-colors hover:border-fg/30"
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              className="absolute inset-y-0 left-0 flex w-72 flex-col border-r border-line bg-surface text-sm shadow-2xl"
            >
              <div className="bg-dot-grid flex items-center justify-between border-b border-line px-4 py-3">
                {brand}
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="grid size-7 place-items-center rounded-md border border-line bg-surface text-muted transition-colors hover:text-fg"
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="min-h-0 flex-1">
                <Menu idPrefix="mobile" />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
