"use client";

import { TLink } from "@/components/motion/page-transition";
import { Logo } from "@/components/hero-fintech/logo";

export type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

export const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/pricing#faq" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Quickstart", href: "/developers#quickstart" },
      { label: "SDKs", href: "/developers#sdks" },
      { label: "Webhooks", href: "/developers#webhooks" },
      { label: "API reference", href: "/developers#reference" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Customers", href: "/#customers" },
      { label: "Careers", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer({
  brand = "Dunepay",
  description = "Run your business calmly, pay faster always. Built for modern finance teams.",
  columns = DEFAULT_COLUMNS,
  legal = [
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
}: {
  brand?: string;
  description?: string;
  columns?: FooterColumn[];
  legal?: { label: string; href: string }[];
}) {
  return (
    <footer className="overflow-hidden bg-[#0f1a0b] px-5 pt-16 text-white/65 sm:pt-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.2fr_1.8fr] lg:gap-16">
          <div className="max-w-sm space-y-5">
            <TLink href="/" aria-label={brand} className="inline-block">
              <Logo name={brand} className="!text-white" />
            </TLink>
            <p className="max-w-[36ch] text-[15px] leading-relaxed">{description}</p>
            <div className="flex items-center gap-5 pt-1 text-sm">
              <a href="#" className="transition-colors hover:text-white">X (Twitter)</a>
              <a href="#" className="transition-colors hover:text-white">GitHub</a>
              <a href="#" className="transition-colors hover:text-white">LinkedIn</a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-sans text-sm font-medium tracking-normal !text-white">{col.title}</h3>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <TLink href={link.href} className="transition-colors hover:text-white">
                        {link.label}
                      </TLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-sm">
          <span>© 2026 {brand}. All rights reserved.</span>
          <nav aria-label="Legal" className="flex flex-wrap gap-5">
            {legal.map((l) => (
              <TLink key={l.label} href={l.href} className="hover:text-white">
                {l.label}
              </TLink>
            ))}
          </nav>
        </div>

        <div aria-hidden className="-mb-[0.09em] select-none whitespace-nowrap pt-2 text-center font-display text-[clamp(74px,22vw,340px)] font-[350] leading-[0.85] tracking-[-0.03em] text-[#a3bc82]">
          {brand}
        </div>
      </div>
    </footer>
  );
}
