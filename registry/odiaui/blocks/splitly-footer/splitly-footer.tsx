"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "motion/react";
import { Check, ChevronDown } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Content: edit everything here, the layout below doesn't need to change.   */
/* -------------------------------------------------------------------------- */

export type SplitlyFooterProps = {
  brand?: string;
  description?: string;
  email?: string;
  className?: string;
};

export type FooterProps = SplitlyFooterProps;

const DEFAULT_DESCRIPTION =
  "Split expenses with friends, trips and roommates. One clear place to log who paid, see who owes whom and settle up.";

type FooterLink = { label: string; href: string; badge?: string };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#" },
      { label: "Integrations", href: "#" },
      { label: "Changelog", href: "#", badge: "New" },
      { label: "Pricing", href: "#" },
      { label: "Roadmap", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
  {
    title: "Teams",
    links: [
      { label: "Startups", href: "#" },
      { label: "Agencies", href: "#" },
      { label: "Open source", href: "#" },
      { label: "Remote teams", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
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
/*  Icons (inline so there are no brand-icon version issues)                  */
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
/*  Motion                                                                    */
/* -------------------------------------------------------------------------- */

const ease = [0.22, 1, 0.36, 1] as const;

const columnVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

const wordmarkLetter: Variants = {
  hidden: { y: "60%", opacity: 0 },
  show: (i: number) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 0.7, ease, delay: i * 0.04 },
  }),
};

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

function Logo({ brand }: { brand: string }) {
  return (
    <a
      href="/"
      className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
    >
      <motion.svg
        width="26"
        height="26"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden
        whileHover={{ rotate: -8, scale: 1.06 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        <rect width="22" height="22" rx="6" className="fill-orange-500" />
        <path d="M11 4.5a6.5 6.5 0 1 0 0 13z" fill="#fff" />
        <path d="M11 4.5a6.5 6.5 0 0 1 0 13z" fill="#fff" opacity=".55" />
      </motion.svg>
      <span className="text-lg font-semibold tracking-tight text-white">
        {brand}
      </span>
    </a>
  );
}

/** Link with an underline that draws in from the left on hover / focus. */
function NavLink({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group/link relative inline-flex items-center gap-2 rounded-sm py-0.5 text-sm text-neutral-400 transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-orange-400 transition-transform duration-300 ease-out group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100" />
      </span>
    </a>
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
        className="flex h-11 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] pr-3.5 pl-3.5 text-sm font-medium text-white transition-colors hover:border-white/25 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
      >
        <span aria-hidden className="text-base leading-none">
          {current.flag}
        </span>
        {current.label}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25, ease }}>
          <ChevronDown size={14} className="text-neutral-400" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease }}
            style={{ transformOrigin: "bottom right" }}
            className="absolute right-0 bottom-full z-20 mb-2 w-48 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 p-1.5 shadow-2xl shadow-black/60 lg:top-full lg:bottom-auto lg:mt-2 lg:mb-0"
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
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm text-neutral-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <span aria-hidden>{lang.flag}</span>
                    <span className="flex-1">{lang.label}</span>
                    {active && <Check size={14} className="text-orange-400" />}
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

function Wordmark({ brand }: { brand: string }) {
  const letters = brand.toLowerCase().split("");
  return (
    <motion.div
      aria-hidden
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      className="pointer-events-none flex select-none justify-between overflow-hidden px-1 leading-[0.8] font-semibold tracking-tighter"
      style={{
        fontSize: "clamp(4rem, 17.5vw, 16rem)",
        WebkitMaskImage: "linear-gradient(to bottom, #000 25%, transparent 92%)",
        maskImage: "linear-gradient(to bottom, #000 25%, transparent 92%)",
      }}
    >
      {letters.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          custom={i}
          variants={wordmarkLetter}
          className="bg-gradient-to-b from-white/25 to-white/[0.03] bg-clip-text pb-[0.12em] text-transparent"
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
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
}: SplitlyFooterProps) {
  return (
    <MotionConfig reducedMotion="user">
      <footer className={`relative overflow-hidden bg-neutral-950 text-neutral-400 ${className}`}>
        {/* soft glow behind the brand block */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-6 pt-16 sm:px-8">
          {/* Top: brand + columns + language */}
          <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)_auto] lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease }}
              className="max-w-xs"
            >
              <Logo brand={brand} />
              <p className="mt-4 text-sm leading-relaxed text-pretty">
                {description}
              </p>

              <a
                href={`mailto:${email}`}
                className="mt-5 inline-block text-sm text-white underline decoration-white/20 underline-offset-4 transition-colors hover:decoration-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
              >
                {email}
              </a>

              <ul className="mt-6 flex gap-2.5">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <motion.a
                      href={s.href}
                      aria-label={`${brand} on ${s.label}`}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 400, damping: 18 }}
                      className="flex size-10 items-center justify-center rounded-full border border-white/10 text-neutral-400 transition-colors hover:border-orange-400/60 hover:bg-orange-500/10 hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
                    >
                      {s.icon}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {COLUMNS.map((col) => (
              <motion.nav
                key={col.title}
                aria-label={col.title}
                variants={columnVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
              >
                <motion.h3
                  variants={itemVariants}
                  className="mb-4 text-sm font-semibold text-white"
                >
                  {col.title}
                </motion.h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <motion.li key={link.label} variants={itemVariants}>
                      <NavLink href={link.href}>
                        {link.label}
                        {link.badge && (
                          <span className="rounded-md bg-orange-500 px-1.5 py-0.5 text-[10px] leading-none font-bold text-white">
                            {link.badge}
                          </span>
                        )}
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </motion.nav>
            ))}

            <div className="lg:justify-self-end">
              <LanguageSelect />
            </div>
          </div>

          {/* Ask AI */}
          <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-8">
            <p className="text-sm">Ask your AI about {brand}</p>
            <ul className="flex flex-wrap gap-2">
              {AI_ASSISTANTS.map((ai) => (
                <li key={ai.label}>
                  <motion.a
                    href={ai.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-block rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-white/30 hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
                  >
                    {ai.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {brand}. All rights reserved.</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {LEGAL.map((l) => (
                <li key={l.label}>
                  <NavLink href={l.href}>{l.label}</NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The one memorable thing: a huge wordmark that rises in once */}
        <div className="relative mx-auto max-w-[110rem] px-4">
          <Wordmark brand={brand} />
        </div>
      </footer>
    </MotionConfig>
  );
}

export { SplitlyFooter as Footer };
export default SplitlyFooter;
