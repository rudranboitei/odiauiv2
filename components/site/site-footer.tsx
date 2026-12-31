"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Heart } from "lucide-react";
import { motion } from "motion/react";
import { AUTHOR_URL, REPO_URL, SPONSOR_URL, X_URL } from "@/lib/seo";
import { GitHubIcon, OdiaUILogo, XIcon } from "./icons";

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
      { label: "Text Animations", href: "/components?group=text" },
      { label: "Blocks", href: "/blocks" },
      { label: "Templates", href: "/templates" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Installation", href: "/docs/installation" },
      { label: "Logo Intro", href: "/docs/logo-intro" },
      { label: "Lanyard ID Card", href: "/docs/lanyard-id-card" },
      { label: "Magnetic Letters", href: "/docs/magnetic-letters" },
      { label: "llms.txt", href: "/llms.txt", external: true },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: REPO_URL, external: true },
      { label: "GitHub Sponsors", href: SPONSOR_URL, external: true },
      { label: "X / Twitter", href: X_URL, external: true },
      { label: "MIT License", href: "/legal" },
      { label: "Sitemap", href: "/sitemap.xml", external: true },
    ],
  },
];

const WORDMARK_LETTERS = "odiaui".split("");

/** Site-wide editorial footer with brand accents, link columns, and oversized cropped wordmark. */
export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-line bg-panel/50">
      {/* Gradient hairline + soft brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent_0%,#4f8dff_28%,#2563eb_50%,#4f8dff_72%,transparent_100%)] opacity-75"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_0%,rgba(79,141,255,0.12),transparent_42%),radial-gradient(circle_at_8%_100%,rgba(37,99,235,0.08),transparent_40%)]"
      />

      <div className="relative mx-auto max-w-[1560px] px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-12 pb-12 lg:grid-cols-[1.35fr_2fr] lg:gap-16">
          {/* Brand column */}
          <div className="max-w-sm space-y-5">
            <Link href="/" aria-label="odiaui home" className="inline-flex items-center gap-2.5 text-fg">
              <OdiaUILogo className="h-6 w-auto" />
              <span className="rounded-full border border-[#4f8dff]/30 bg-[linear-gradient(180deg,rgba(79,141,255,0.14)_0%,rgba(37,99,235,0.06)_100%)] px-2 py-0.5 font-mono text-[10px] font-medium text-fg/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
                MIT
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Crafted React components, tactile UI blocks, and kinetic text effects built with Tailwind CSS v4 and Motion.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                href="/docs/installation"
                className="btn-primary h-8 px-4 text-xs"
              >
                Get started
              </Link>
              <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3 text-xs text-muted-foreground">
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-brand-gradient shadow-[0_0_8px_rgba(37,99,235,0.5)]"
                />
                Open source · MIT
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="odiaui on GitHub"
                title="GitHub"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-[#4f8dff]/40 hover:bg-surface hover:text-fg"
              >
                <GitHubIcon className="size-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rudran Boitei on X"
                title="X / Twitter"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-[#4f8dff]/40 hover:bg-surface hover:text-fg"
              >
                <XIcon className="size-3.5" />
                <span>@rudranboitei</span>
              </a>
              <a
                href={SPONSOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sponsor on GitHub"
                title="Sponsor on GitHub"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-rose-500/35 hover:bg-rose-500/[0.06] hover:text-fg"
              >
                <Heart className="size-3.5 fill-rose-500/15 text-rose-500" />
                <span>Sponsor</span>
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-fg">
                  <span
                    aria-hidden
                    className="h-3 w-[2px] rounded-full bg-brand-gradient"
                  />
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
                          className="link-gradient-underline group inline-flex items-center gap-1 pb-0.5 text-muted-foreground transition-colors hover:text-fg"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="size-3 -translate-x-0.5 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-70" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="link-gradient-underline inline-block pb-0.5 text-muted-foreground transition-colors hover:text-fg"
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
            © 2026 <strong className="font-semibold text-brand-gradient">odiaui</strong> · Built by{" "}
            <a
              href={AUTHOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-[#4f8dff]"
            >
              Rudran Boitei
            </a>
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href="/legal" className="link-gradient-underline pb-0.5 transition-colors hover:text-fg">
              MIT License
            </Link>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="link-gradient-underline pb-0.5 transition-colors hover:text-fg"
            >
              llms.txt
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface/80 py-1 pl-2 pr-3.5 text-xs font-medium text-muted-foreground transition-colors hover:border-[#4f8dff]/40 hover:text-fg"
            >
              <span className="grid size-5 place-items-center rounded-full bg-brand-gradient text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_8px_rgba(37,99,235,0.35)]">
                <ArrowUp className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5" />
              </span>
              <span>Back to top</span>
            </button>
          </div>
        </div>

        {/* Oversized cropped display wordmark */}
        <div
          aria-hidden
          className="pointer-events-none flex select-none justify-center overflow-hidden pt-4 -mb-[0.11em]"
        >
          <div className="flex items-baseline text-[clamp(4.5rem,23vw,20rem)] font-semibold leading-[0.78] tracking-[-0.06em]">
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
                className="inline-block bg-[linear-gradient(180deg,rgba(79,141,255,0.24)_0%,rgba(37,99,235,0.05)_100%)] bg-clip-text text-transparent"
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
