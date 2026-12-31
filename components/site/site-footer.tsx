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

/** Site-wide flat editorial footer with solid brand accents and oversized cropped wordmark. */
export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-line bg-panel">
      <div className="relative mx-auto max-w-[1560px] px-4 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid gap-12 pb-12 lg:grid-cols-[1.35fr_2fr] lg:gap-16">
          {/* Brand column */}
          <div className="max-w-sm space-y-5">
            <Link href="/" aria-label="odiaui home" className="inline-flex items-center gap-2.5 text-fg">
              <OdiaUILogo className="h-6 w-auto" />
              <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                MIT
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Crafted React components, tactile UI blocks, and kinetic text effects built with Tailwind CSS v4 and Motion.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/docs/installation"
                className="inline-flex h-8 items-center rounded-full bg-[#2563eb] px-4 text-xs font-medium text-white transition-colors hover:bg-[#1d4ed8]"
              >
                Get started
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                Open source · MIT
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1 text-xs font-medium text-muted-foreground">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="odiaui on GitHub"
                title="GitHub"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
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
                className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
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
                className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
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
                    className="h-3 w-[2px] rounded-full bg-accent"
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
            © 2026 <strong className="font-semibold text-fg">odiaui</strong> · Built by{" "}
            <a
              href={AUTHOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
            >
              Rudran Boitei
            </a>
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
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
              className="group inline-flex items-center gap-1 transition-colors hover:text-fg"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5" />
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
                className="inline-block text-accent/15"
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
