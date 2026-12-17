"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { PillButton } from "./pill-button";

const EASE = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Features", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Blogs", href: "#" },
];

const menu: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  show: { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.5, ease: EASE, staggerChildren: 0.07, delayChildren: 0.25 } },
  exit: { clipPath: "inset(0 0 100% 0)", transition: { duration: 0.4, ease: EASE, delay: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

export function SiteHeader({
  links = NAV_LINKS,
  cta = "Get Started",
  ctaHref = "#",
}: {
  links?: typeof NAV_LINKS;
  cta?: string;
  ctaHref?: string;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock page scroll + Escape to close + auto-close when resizing to desktop
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    // NOTE: no transform / backdrop-filter on this element, otherwise the
    // fixed mobile menu would be positioned relative to it (the "weird open" bug).
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 border-b border-black/5 bg-white/80 backdrop-blur-xl transition-opacity duration-300 ${scrolled && !open ? "opacity-100" : "opacity-0"}`}
      />
      <nav className="relative z-50 mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 md:h-[88px]">
        <a href="#" aria-label="Home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 text-[16px] md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="text-neutral-950/80 transition-colors hover:text-neutral-950">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <PillButton href={ctaHref}>{cta}</PillButton>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="relative size-11 md:hidden"
        >
          <motion.span className="absolute left-2.5 top-[15px] h-0.5 w-6 rounded-full bg-neutral-950" animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.3, ease: EASE_OUT }} />
          <motion.span className="absolute left-2.5 top-[21px] h-0.5 w-6 rounded-full bg-neutral-950" animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.2 }} />
          <motion.span className="absolute left-2.5 top-[27px] h-0.5 w-6 rounded-full bg-neutral-950" animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.3, ease: EASE_OUT }} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            variants={menu}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white px-5 pb-8 pt-[88px] md:hidden"
          >
            <ul className="mx-auto w-full max-w-md">
              {links.map((l) => (
                <motion.li key={l.label} variants={item} className="border-b border-neutral-200">
                  <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-5 text-[28px] font-medium tracking-tight">
                    {l.label}
                    <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-neutral-400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div variants={item} className="mx-auto mt-auto w-full max-w-md pt-8">
              <PillButton href={ctaHref} className="flex w-full" onClick={() => setOpen(false)}>
                {cta}
              </PillButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
