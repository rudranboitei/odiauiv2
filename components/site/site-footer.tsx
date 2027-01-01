"use client";

import Link from "next/link";
import { AUTHOR_URL, REPO_URL, SPONSOR_URL, X_URL } from "@/lib/seo";
import { ArrowUpIcon, OdiaUILogo } from "./icons";

const LIBRARY_LINKS = [
  { label: "Components", href: "/components" },
  { label: "Text animations", href: "/components?group=text" },
  { label: "Blocks", href: "/blocks" },
  { label: "Templates", href: "/templates" },
];

const RESOURCE_LINKS = [
  { label: "Installation", href: "/docs/installation" },
  { label: "License & terms", href: "/legal" },
  { label: "llms.txt", href: "/llms.txt", external: true },
];

const CONNECT_LINKS = [
  { label: "GitHub", href: REPO_URL },
  { label: "X / Twitter", href: X_URL },
  { label: "Sponsor", href: SPONSOR_URL },
];

const linkClass = "text-[13px] text-muted-foreground transition-colors hover:text-fg";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg pt-10 pb-8">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.8fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              aria-label="odiaui home"
              className="inline-flex items-center gap-2 text-fg transition-opacity hover:opacity-80"
            >
              <OdiaUILogo className="h-5 w-auto" />
              <span className="pill-tag px-2 py-0.5 text-[10px] text-muted-foreground">
                MIT
              </span>
            </Link>
            <p className="mt-3 max-w-[300px] text-[13px] leading-relaxed text-muted-foreground">
              Crafted copy-paste React components, UI blocks, and templates built with Tailwind CSS v4 and Motion.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="btn-secondary mt-5 h-8 px-3.5 text-xs"
            >
              <span>Back to top</span>
              <ArrowUpIcon className="size-3.5" />
            </button>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-fg">Library</h2>
            <ul className="mt-3 space-y-2">
              {LIBRARY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-fg">Resources</h2>
            <ul className="mt-3 space-y-2">
              {RESOURCE_LINKS.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-fg">Connect</h2>
            <ul className="mt-3 space-y-2">
              {CONNECT_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-line pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 odiaui · Open source under MIT License</p>
          <p>
            Built by{" "}
            <a
              href={AUTHOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-fg hover:underline"
            >
              Rudran Boitei
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
