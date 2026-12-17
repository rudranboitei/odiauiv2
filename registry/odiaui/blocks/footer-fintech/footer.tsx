"use client";

import { motion } from "motion/react";
import { Logo } from "../hero-fintech/logo";

const EASE = [0.22, 1, 0.36, 1] as const;

export type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

export const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "One App", href: "#how" },
      { label: "Pricing", href: "#pricing" },
      { label: "Virtual Cards", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Customers", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Help Center", href: "#" },
      { label: "API Status", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
];

export function Footer({
  brand = "Dunepay",
  description = "Run your business calmly, pay faster always. Built for modern finance teams.",
  status = "All systems operational",
  columns = DEFAULT_COLUMNS,
  legal = [
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
}: {
  brand?: string;
  description?: string;
  status?: string;
  columns?: FooterColumn[];
  legal?: { label: string; href: string }[];
}) {
  return (
    <footer className="overflow-hidden border-t border-black/[0.07] bg-white px-5 pt-16 text-neutral-950 sm:pt-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.2fr_1.8fr] lg:gap-16">
          <div className="max-w-sm space-y-5">
            <a href="#" aria-label={brand} className="inline-block">
              <Logo />
            </a>
            <p className="text-sm leading-relaxed text-neutral-600">{description}</p>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#eef3e2]/70 px-3 py-1.5 text-xs font-medium text-[#27401f]">
              <span className="relative grid size-2 place-items-center">
                <span className="absolute size-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              {status}
            </div>
            <div className="flex items-center gap-4 pt-1 text-xs font-medium text-neutral-600">
              <a href="#" className="transition-colors hover:text-neutral-950">X (Twitter)</a>
              <a href="#" className="transition-colors hover:text-neutral-950">GitHub</a>
              <a href="#" className="transition-colors hover:text-neutral-950">LinkedIn</a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-950">{col.title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="transition-colors hover:text-neutral-950">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          aria-hidden
          initial={{ y: "18%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: EASE }}
          className="select-none whitespace-nowrap bg-linear-to-b from-[#27401f]/25 via-[#4f7036]/15 to-transparent bg-clip-text pt-4 text-center text-[clamp(74px,21vw,320px)] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent [mask-image:linear-gradient(#000_32%,transparent_94%)]"
        >
          {brand}
        </motion.div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] py-6 text-xs text-neutral-600">
          <span>© 2026 {brand}. All rights reserved.</span>
          <nav aria-label="Legal" className="flex flex-wrap gap-5 text-neutral-900">
            {legal.map((l) => (
              <a key={l.label} href={l.href} className="hover:underline">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
