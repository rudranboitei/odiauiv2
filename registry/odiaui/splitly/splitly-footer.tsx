"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { EASE, useReveal } from "./splitly-motion";
import { TransitionLink } from "./splitly-transition";

/* -------------------------------------------------------------------------- */
/*  Content: edit everything here, the layout below doesn't need to change.   */
/* -------------------------------------------------------------------------- */

export type SplitlyFooterProps = {
  brand?: string;
  description?: string;
  email?: string;
  className?: string;
  /** Copyright year. Defaults to the current year, read on the client. */
  year?: number;
};

export type FooterProps = SplitlyFooterProps;

const DEFAULT_DESCRIPTION =
  "Split expenses with friends, trips and roommates. One clear place to log who paid, see who owes whom and settle up.";

type FooterLink = { label: string; href: string; badge?: string };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "The app", href: "#app" },
      { label: "Changelog", href: "#", badge: "New" },
      { label: "Pricing", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "Trips", href: "#" },
      { label: "Flatmates", href: "#" },
      { label: "Couples", href: "#" },
      { label: "Events", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "#" },
      { label: "FAQs", href: "#faq" },
      { label: "Help center", href: "#" },
    ],
  },
];

const AI_ASSISTANTS = [
  { label: "ChatGPT", href: "https://chatgpt.com" },
  { label: "Claude", href: "https://claude.ai" },
  { label: "Gemini", href: "https://gemini.google.com" },
  { label: "Perplexity", href: "https://perplexity.ai" },
];

const LEGAL: FooterLink[] = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Cookies", href: "#" },
  { label: "Sitemap", href: "#" },
];

const LANGUAGES = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
];

/* -------------------------------------------------------------------------- */
/*  Icons (inline: no icon-pack version issues)                               */
/* -------------------------------------------------------------------------- */

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
} as const;

const XIcon = () => (
  <svg {...iconProps}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GithubIcon = () => (
  <svg {...iconProps}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.82 1.18 3.08 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg {...iconProps}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const SOCIALS = [
  { label: "X", href: "#", icon: <XIcon /> },
  { label: "GitHub", href: "#", icon: <GithubIcon /> },
  { label: "LinkedIn", href: "#", icon: <LinkedinIcon /> },
];

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

function Logo({ brand }: { brand: string }) {
  return (
    <TransitionLink
      href="/"
      className="inline-flex items-center gap-2.5 rounded-md text-xl font-semibold tracking-[-0.03em] text-white"
    >
      <svg viewBox="0 0 22 22" className="size-8" aria-hidden>
        <rect width="22" height="22" rx="6" fill="#ef6a45" />
        <path d="M11 4.5a6.5 6.5 0 1 0 0 13z" fill="#fff" />
        <path d="M11 4.5a6.5 6.5 0 0 1 0 13z" fill="#fff" opacity=".45" />
      </svg>
      {brand}
    </TransitionLink>
  );
}

/** Link with an underline that draws in from the left on hover and focus. */
function FooterNavLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <TransitionLink
      href={href}
      className="group/link type-small relative inline-flex items-center gap-2 rounded-sm py-0.5 text-white/60 transition-colors duration-200 hover:text-white focus-visible:text-white"
    >
      <span className="relative inline-flex items-center gap-2">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent-bright transition-transform duration-500 ease-out group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100" />
      </span>
    </TransitionLink>
  );
}

function LanguageSelect() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(LANGUAGES[0]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="type-label flex h-12 items-center gap-2.5 rounded-full border border-white/15 px-4 text-white transition-colors duration-200 hover:bg-white/10"
      >
        <span aria-hidden className="text-base leading-none">
          {current.flag}
        </span>
        {current.label}
        <motion.svg
          viewBox="0 0 24 24"
          className="size-4 text-white/60"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: EASE.out }}
        >
          <path d="M6 9l6 6 6-6" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: EASE.out }}
            className="absolute right-0 bottom-full z-20 mb-2 w-52 overflow-hidden rounded-2xl border border-white/10 bg-[#1c1b19] p-1.5 lg:top-full lg:bottom-auto lg:mt-2 lg:mb-0"
          >
            {LANGUAGES.map((lang) => {
              const active = lang.code === current.code;
              return (
                <li key={lang.code} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrent(lang);
                      setOpen(false);
                    }}
                    className="type-small flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-white/75 transition-colors duration-150 hover:bg-white/10 hover:text-white"
                  >
                    <span aria-hidden>{lang.flag}</span>
                    <span className="flex-1">{lang.label}</span>
                    {active && (
                      <svg viewBox="0 0 24 24" className="size-4 text-accent-bright" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/** The one big moment: the brand name rises out of the bottom edge, cropped by it. */
function Wordmark({ brand }: { brand: string }) {
  const letters = brand.toLowerCase().split("");
  const { ref, show } = useReveal("-5% 0px");

  return (
    <div
      ref={ref}
      aria-hidden
      className="page-container pointer-events-none mt-4 flex select-none justify-center overflow-hidden font-semibold tracking-[-0.06em] text-white/[0.07]"
      style={{
        fontSize: "clamp(4.5rem, 20vw, 17rem)",
        lineHeight: 0.8,
        height: "0.62em",
      }}
    >
      {letters.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="rv-word inline-block"
          initial={{ y: "115%" }}
          animate={{ y: show ? "0%" : "115%" }}
          transition={{ duration: 1.1, delay: i * 0.06, ease: EASE.out }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

export function SplitlyFooter({
  brand = "Splitly",
  description = DEFAULT_DESCRIPTION,
  email = "support@splitly.app",
  className = "",
  year,
}: SplitlyFooterProps) {
  const lenis = useLenis();
  const [clientYear, setClientYear] = useState<number | null>(null);

  useEffect(() => {
    setClientYear(new Date().getFullYear());
  }, []);

  const copyrightYear = year ?? clientYear;

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.8 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <footer
        className={`footer-dark relative overflow-hidden bg-ink text-white/60 antialiased ${className}`}
      >
        <div className="page-container pt-20 md:pt-24">
          {/* Top: brand + columns + language */}
          <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(3,1fr)_auto] lg:gap-10">
            <div className="max-w-xs">
              <Logo brand={brand} />
              <p className="type-small mt-4">{description}</p>

              <a
                href={`mailto:${email}`}
                className="type-small mt-5 inline-block text-white underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:decoration-accent-bright"
              >
                {email}
              </a>

              <ul className="mt-6 flex gap-2.5">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <motion.a
                      href={s.href}
                      aria-label={`${brand} on ${s.label}`}
                      whileTap={{ scale: 0.92 }}
                      transition={{ duration: 0.15, ease: EASE.out }}
                      className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors duration-200 hover:bg-white hover:text-ink"
                    >
                      {s.icon}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="type-label mb-4 text-white">{col.title}</h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <FooterNavLink href={link.href}>
                        {link.label}
                        {link.badge && (
                          <span className="type-micro rounded bg-accent px-1.5 py-1 text-white">
                            {link.badge}
                          </span>
                        )}
                      </FooterNavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="lg:justify-self-end">
              <LanguageSelect />
            </div>
          </div>

          {/* Ask AI */}
          <div className="mt-16 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-8">
            <p className="type-small">Ask your AI about {brand}</p>
            <ul className="flex flex-wrap gap-2">
              {AI_ASSISTANTS.map((ai) => (
                <li key={ai.label}>
                  <a
                    href={ai.href}
                    target="_blank"
                    rel="noreferrer"
                    className="type-small inline-block rounded-full border border-white/15 px-4 py-2 text-white/75 transition-colors duration-200 hover:bg-white hover:text-ink"
                  >
                    {ai.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="type-small">
              © {copyrightYear ? `${copyrightYear} ` : ""}{brand}. All rights reserved.
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {LEGAL.map((l) => (
                <li key={l.label}>
                  <FooterNavLink href={l.href}>{l.label}</FooterNavLink>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={toTop}
                  className="type-small rounded-full border border-white/15 px-4 py-2 text-white/75 transition-colors duration-200 hover:bg-white hover:text-ink"
                >
                  Back to top
                </button>
              </li>
            </ul>
          </div>
        </div>

        <Wordmark brand={brand} />
      </footer>
    </MotionConfig>
  );
}

export { SplitlyFooter as Footer };
export default SplitlyFooter;
