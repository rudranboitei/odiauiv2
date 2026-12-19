"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { TLink } from "@/components/motion/page-transition";
import { Logo } from "./logo";
import { PillButton } from "./pill-button";

const EASE = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Developers", href: "/developers" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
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

/** Floating dark pill on desktop (logo, links, white call-to-action), full-screen menu on mobile. */
export function SiteHeader({
  links = NAV_LINKS,
  cta = "Talk to us",
  ctaHref = "/contact",
}: {
  links?: typeof NAV_LINKS;
  cta?: string;
  ctaHref?: string;
}) {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useLenis(({ scroll, direction }) => {
    if (scroll < 160) setHidden(false);
    else if (direction === 1) setHidden(true);
    else if (direction === -1) setHidden(false);
  });

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, lenis]);

  const desktop = links.filter((l) => l.href !== "/");
  const isActive = (href: string) => href === pathname;

  return (
    // transform lives on the inner wrapper, never on <header>, so the fixed mobile menu is not trapped inside it
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        animate={{ y: hidden && !open ? "-140%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="mx-auto flex max-w-[1200px] items-center justify-between px-5 pt-4 lg:justify-center lg:pt-5"
      >
        <nav
          aria-label="Main"
          className="relative z-50 flex h-14 w-full items-center justify-between rounded-2xl bg-neutral-950 pl-5 pr-2 shadow-[0_10px_30px_rgb(0_0_0/0.18)] lg:w-auto lg:gap-10 lg:pr-2"
        >
          <TLink href="/" aria-label="Dunepay home" onClick={() => setOpen(false)}>
            <Logo className="!text-white !text-[22px]" />
          </TLink>

          <ul className="hidden items-center gap-1 text-sm font-medium lg:flex">
            {desktop.map((l) => (
              <li key={l.label} className="relative">
                <TLink
                  href={l.href}
                  className={`relative block rounded-xl px-4 py-2 transition-colors ${
                    isActive(l.href) ? "text-neutral-950" : "text-white/75 hover:text-white"
                  }`}
                >
                  {isActive(l.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-white"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </TLink>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative size-11 lg:hidden"
          >
            <motion.span
              className="absolute left-2.5 top-[15px] h-0.5 w-6 rounded-full bg-white"
              animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            />
            <motion.span
              className="absolute left-2.5 top-[21px] h-0.5 w-6 rounded-full bg-white"
              animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="absolute left-2.5 top-[27px] h-0.5 w-6 rounded-full bg-white"
              animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            />
          </button>
          <TLink
            href={ctaHref}
            className="hidden rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-[#d6e2bf] lg:block"
          >
            {cta}
          </TLink>
        </nav>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            variants={menu}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white px-5 pb-8 pt-[96px] lg:hidden"
          >
            <ul className="mx-auto w-full max-w-md">
              {links.map((l) => (
                <motion.li key={l.label} variants={item} className="border-b border-neutral-200">
                  <TLink
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-5 font-display text-[32px] text-neutral-950"
                  >
                    {l.label}
                    <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-neutral-400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </TLink>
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
