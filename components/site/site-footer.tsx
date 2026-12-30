"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { BrandMark, GitHubIcon, XIcon } from "./icons";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Library",
    links: [
      { label: "Components", href: "/components" },
      { label: "AI & Chat", href: "/components?group=ai" },
      { label: "Text Animations", href: "/components?group=text" },
      { label: "Blocks", href: "/blocks" },
      { label: "Templates", href: "/templates" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Installation", href: "/docs/installation" },
      { label: "AI Chat Input", href: "/docs/ai-chat-input" },
      { label: "Lanyard ID Card", href: "/docs/lanyard-id-card" },
      { label: "llms.txt", href: "/llms.txt", external: true },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: "https://github.com/rudranboitei/odiauiv2", external: true },
      { label: "X / Twitter", href: "https://x.com/rudranboitei", external: true },
      { label: "MIT License", href: "/legal" },
      { label: "Sitemap", href: "/sitemap.xml", external: true },
    ],
  },
];

const WORDMARK_LETTERS = "odiaui".split("");

/** Site-wide editorial footer with link columns and oversized cropped brand wordmark. */
export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#fafafa] dark:bg-surface/40">
      <div className="mx-auto max-w-[1360px] px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-12 pb-12 lg:grid-cols-[1.35fr_2fr] lg:gap-16">
          {/* Brand column */}
          <div className="max-w-sm space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-fg text-bg">
                <BrandMark className="size-[18px]" />
              </span>
              <span className="text-lg font-semibold tracking-tight text-fg">odiaui</span>
              <span className="rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                MIT
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Crafted React components, streaming AI chat primitives, and interactive UI blocks built with Tailwind CSS v4 and Motion.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://github.com/rudranboitei/odiauiv2"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="odiaui on GitHub"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:border-line-strong hover:text-fg"
              >
                <GitHubIcon className="size-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://x.com/rudranboitei"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rudran Boitei on X"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:border-line-strong hover:text-fg"
              >
                <XIcon className="size-3.5" />
                <span>@rudranboitei</span>
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-fg">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-fg"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="size-3 -translate-x-0.5 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-70" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="inline-block text-muted-foreground transition-colors hover:text-fg"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Utility & legal bar */}
        <div className="flex flex-col gap-4 border-t border-line py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 <strong className="font-medium text-fg">odiaui</strong> · Built by{" "}
            <a
              href="https://github.com/rudranboitei"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
            >
              Rudran Boitei
            </a>
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/legal" className="transition-colors hover:text-fg">
              MIT License
            </Link>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-fg"
            >
              llms.txt
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-fg transition-colors hover:border-line-strong hover:bg-panel"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3" />
            </button>
          </div>
        </div>

        {/* Oversized cropped display wordmark */}
        <div
          aria-hidden
          className="pointer-events-none flex select-none justify-center overflow-hidden pt-4 -mb-[0.11em]"
        >
          <div className="flex items-baseline text-[clamp(4.5rem,23vw,20rem)] font-semibold leading-[0.78] tracking-[-0.06em] text-fg/[0.08] dark:text-white/[0.07]">
            {WORDMARK_LETTERS.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{ y: "28%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
