"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type NavItem = { label: string; href: `#${string}` };

export type DynamicNavbarProps = {
  items: NavItem[];
  action: { label: string; href: string };
  logo?: React.ReactNode;
  /** Use light glass at the top when the hero behind is dark or saturated */
  glassAtTop?: boolean;
  className?: string;
};

function Chakra() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 2.5v7M12 14.5v7M2.5 12h7M14.5 12h7M5.3 5.3l4.9 4.9M13.8 13.8l4.9 4.9M18.7 5.3l-4.9 4.9M10.2 13.8l-4.9 4.9" />
    </svg>
  );
}

export function DynamicNavbar({ items, action, logo = <Chakra />, glassAtTop = false, className }: DynamicNavbarProps) {
  const [active, setActive] = React.useState(0);
  const [scrolled, setScrolled] = React.useState(false);
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const [tapped, setTapped] = React.useState(false);
  const nav = React.useRef<HTMLElement>(null);
  const leave = React.useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();
  const open = !scrolled || hover || focus || tapped;

  React.useEffect(() => {
    const onScroll = () => {
      let next = 0;
      items.forEach((item, i) => {
        const el = document.getElementById(item.href.slice(1));
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) next = i;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) next = items.length - 1;
      setActive(next);
      setScrolled(window.scrollY > 40);
      setTapped(false);
    };
    const onOutside = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setTapped(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointerdown", onOutside);
      window.clearTimeout(leave.current);
    };
  }, [items]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-1 pt-4">
      <nav
        ref={nav}
        aria-label="Main"
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          window.clearTimeout(leave.current);
          setHover(true);
        }}
        onPointerLeave={() => {
          leave.current = window.setTimeout(() => setHover(false), 180);
        }}
        onFocus={(e) => setFocus(e.target.matches(":focus-visible"))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
        }}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          setHover(false);
          setFocus(false);
          setTapped(false);
          (document.activeElement as HTMLElement | null)?.blur();
        }}
        className={cn(
          "pointer-events-auto flex max-w-full items-center rounded-full border border-white/20 p-1.5 shadow-xl shadow-black/15 backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-500 sm:p-2.5",
          glassAtTop && !scrolled ? "bg-white/15" : "bg-neutral-900/75",
          className,
        )}
      >
        <a
          href={items[0]?.href}
          aria-label="Home"
          className="mr-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-white text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mr-2 sm:size-10"
        >
          {logo}
        </a>
        <div className="flex min-w-0 overflow-x-auto">
          {items.map((item, i) => {
            const current = i === active;
            return (
              <motion.a
                key={item.href}
                href={item.href}
                aria-current={current ? "location" : undefined}
                initial={false}
                animate={{ width: open ? "auto" : current ? 80 : 0, opacity: open || current ? 1 : 0 }}
                transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.45 }}
                onClick={(e) => {
                  if (scrolled && !open && current) {
                    e.preventDefault();
                    setTapped(true);
                  } else setTapped(false);
                }}
                className={cn(
                  "flex h-9 shrink-0 justify-center overflow-hidden rounded-full text-xs font-medium tracking-tight transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:h-10 sm:text-base",
                  current ? "text-white" : "text-white/75",
                  current && scrolled && "bg-white/20",
                )}
              >
                <span className="flex w-max shrink-0 items-center px-1 sm:px-2">{item.label}</span>
              </motion.a>
            );
          })}
        </div>
        <a
          href={action.href}
          className="ml-1 flex h-9 shrink-0 items-center rounded-full bg-white px-2.5 text-xs font-semibold text-neutral-950 transition duration-200 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95 sm:ml-2 sm:h-10 sm:px-5 sm:text-base"
        >
          {action.label}
        </a>
      </nav>
    </header>
  );
}

export default DynamicNavbar;
