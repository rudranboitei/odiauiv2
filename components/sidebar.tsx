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
  const link = (href: string) => `block py-0.5 ${path === href ? "font-medium text-fg" : "text-muted hover:text-fg"}`;

  return (
    <div className="space-y-3">
      <input ref={searchRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search  /" aria-label="Search components"
        className="w-full border-b border-line bg-transparent pb-1 outline-none focus:border-fg" />
      <nav>
        <Link href="/" className={link("/")}>Home</Link>
        <Link href="/docs/installation" className={link("/docs/installation")}>Installation</Link>
        {nav.map((group) => {
          const links = group.links.filter((l) => l.title.toLowerCase().includes(q));
          const groupMatches = group.title.toLowerCase().includes(q);
          if (!links.length && !groupMatches) return null;
          const shown = q !== "" || !closed.includes(group.title);
          return (
            <div key={group.title} className="mt-2">
              <div className="flex w-full items-center justify-between py-0.5">
                <Link href={group.href} className={path === group.href ? "font-medium text-fg" : "hover:text-fg"}>
                  {group.title}
                </Link>
                <button
                  type="button"
                  aria-label={`Toggle ${group.title}`}
                  aria-expanded={shown}
                  className="px-1 text-muted hover:text-fg"
                  onClick={() => setClosed(shown ? [...closed, group.title] : closed.filter((t) => t !== group.title))}
                >
                  {shown ? "−" : "+"}
                </button>
              </div>
              {shown && links.length > 0 && (
                <div className="border-l border-line pl-3">
                  {links.map((l) => <Link key={l.href} href={l.href} className={link(l.href)}>{l.title}</Link>)}
                </div>
              )}
            </div>
          );
        })}
      </nav>
      <button onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="text-muted hover:text-fg">
        <span className="dark:hidden">Dark theme</span><span className="hidden dark:inline">Light theme</span>
      </button>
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
    <Link href="/" className="inline-flex items-center" aria-label="odiaui home">
      <img
        src="/brand/wordmark-ink.svg"
        alt="odiaui"
        width={518}
        height={196}
        className="h-auto w-[96px] dark:hidden"
      />
      <img
        src="/brand/wordmark-white.svg"
        alt="odiaui"
        width={518}
        height={196}
        className="hidden h-auto w-[96px] dark:block"
      />
    </Link>
  );

  return (
    <>
      {/* Desktop: the original quiet text column */}
      <aside className="sticky top-0 z-40 hidden h-dvh w-[136px] justify-self-end overflow-y-auto pt-[76px] text-sm lg:block">
        <div className="mb-5">{brand}</div>
        <Menu searchRef={search} />
      </aside>

      {/* Mobile: top bar and slide-in sidebar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-bg px-5 py-3 text-sm lg:hidden">
        {brand}
        <button aria-expanded={open} onClick={() => setOpen(true)}>Menu</button>
      </div>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="absolute inset-0 bg-black/40" />
            <motion.aside initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.2 }}
              className="absolute inset-y-0 left-0 w-64 overflow-y-auto border-r border-line bg-bg p-5 text-sm">
              <div className="mb-5 flex items-center justify-between">
                {brand}
                <button onClick={() => setOpen(false)}>Close</button>
              </div>
              <Menu />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
