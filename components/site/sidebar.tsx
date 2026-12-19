"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/lib/nav";

function Menu({ searchRef }: { searchRef?: React.Ref<HTMLInputElement> }) {
  const path = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [closed, setClosed] = useState<string[]>([]);
  const q = query.trim().toLowerCase();

  const itemClass = (href: string) =>
    `flex items-center justify-between rounded-md border px-2.5 py-1.5 text-[13px] transition-colors ${
      path === href
        ? "border-line bg-surface font-medium text-fg shadow-[0_1px_0_rgba(0,0,0,0.03)]"
        : "border-transparent text-muted hover:bg-surface/60 hover:text-fg"
    }`;

  return (
    <div className="flex h-full flex-col gap-4">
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
          className="w-full rounded-lg border border-line bg-surface py-1.5 pl-8 pr-8 font-mono text-xs text-fg outline-none transition placeholder:text-muted/80 focus:border-fg/35"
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
          <kbd className="pointer-events-none absolute right-2 rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-[10px] text-muted">
            /
          </kbd>
        )}
      </div>

      <nav className="flex-1 space-y-4 overflow-y-auto pr-0.5">
        <div className="space-y-0.5">
          <Link href="/" className={itemClass("/")}>
            <span>Overview</span>
          </Link>
          <Link href="/docs/installation" className={itemClass("/docs/installation")}>
            <span>Installation</span>
          </Link>
        </div>

        {nav.map((group) => {
          const links = group.links.filter((l) => l.title.toLowerCase().includes(q));
          const groupMatches = group.title.toLowerCase().includes(q);
          if (!links.length && !groupMatches) return null;
          const shown = q !== "" || !closed.includes(group.title);
          return (
            <div key={group.title} className="space-y-1">
              <div className="flex items-center justify-between px-2">
                <Link
                  href={group.href}
                  className={`font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] transition-colors ${
                    path === group.href ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {group.title}
                </Link>
                <div className="flex items-center gap-1">
                  <span className="font-mono text-[10px] text-muted">{group.links.length}</span>
                  <button
                    type="button"
                    aria-label={`Toggle ${group.title}`}
                    aria-expanded={shown}
                    className="grid size-5 place-items-center rounded text-muted transition-colors hover:bg-surface hover:text-fg"
                    onClick={() =>
                      setClosed(shown ? [...closed, group.title] : closed.filter((t) => t !== group.title))
                    }
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 16 16"
                      className={`size-3 fill-none stroke-current transition-transform ${shown ? "rotate-0" : "-rotate-90"}`}
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4.5 6.5L8 10l3.5-3.5" />
                    </svg>
                  </button>
                </div>
              </div>
              {shown && links.length > 0 && (
                <div className="space-y-0.5">
                  {links.map((l) => (
                    <Link key={l.href} href={l.href} className={itemClass(l.href)}>
                      <span className="truncate">{l.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="flex items-center justify-between gap-2 border-t border-line pt-3 text-xs">
        <button
          type="button"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-muted transition-colors hover:border-fg/30 hover:text-fg"
        >
          <span className="size-2 rounded-full bg-amber-400 dark:hidden" aria-hidden />
          <span className="hidden size-2 rounded-full bg-indigo-400 dark:inline-block" aria-hidden />
          <span className="dark:hidden">dark</span>
          <span className="hidden dark:inline">light</span>
        </button>
        <a
          href="https://github.com/rudranboitei"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:bg-surface hover:text-fg"
        >
          github ↗
        </a>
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
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="odiaui home">
      <img
        src="/logo.svg"
        alt="odiaui"
        width={460}
        height={140}
        className="h-5 w-auto dark:hidden"
      />
      <img
        src="/logo-white.svg"
        alt="odiaui"
        width={460}
        height={140}
        className="hidden h-5 w-auto dark:block"
      />
    </Link>
  );

  return (
    <>
      <aside className="sticky top-0 z-30 hidden h-dvh py-10 lg:block">
        <div className="flex h-full flex-col">
          <div className="mb-5 flex items-center justify-between px-1">
            {brand}
            <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted">
              v2
            </span>
          </div>
          <div className="min-h-0 flex-1">
            <Menu searchRef={search} />
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-40 -mx-4 flex items-center justify-between border-b border-line bg-bg/90 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
        {brand}
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="rounded-md border border-line bg-surface px-3 py-1 font-mono text-xs font-medium text-fg"
        >
          menu
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.2 }}
              className="absolute inset-y-0 left-0 flex w-72 flex-col border-r border-line bg-bg p-5 text-sm shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between">
                {brand}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-muted hover:text-fg"
                >
                  close
                </button>
              </div>
              <div className="min-h-0 flex-1">
                <Menu />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
