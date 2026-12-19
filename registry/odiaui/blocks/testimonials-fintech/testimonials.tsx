"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { TLink } from "@/components/motion/page-transition";

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  metric: string;
  metricLabel: string;
  tags: string[];
  bg: string;
  fg: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Meera Pattnaik",
    role: "Finance lead",
    company: "Orbitly",
    quote:
      "Moved payroll for 28 people to Dunepay in an afternoon, got TDS right every month and stopped the reminder emails from our CA.",
    metric: "2 days to 20 min",
    metricLabel: "Monthly payroll run",
    tags: ["Payroll", "TDS", "Compliance"],
    bg: "#27401f",
    fg: "#ffffff",
  },
  {
    name: "Arjun Sahoo",
    role: "Founder",
    company: "Kaveri",
    quote:
      "Vendors stopped chasing us. Money lands in under two seconds and the UTR is already in the ledger when they ask.",
    metric: "1.4 s",
    metricLabel: "Median settlement",
    tags: ["Payouts", "IMPS", "Ledger"],
    bg: "#d6e2bf",
    fg: "#27401f",
  },
  {
    name: "Sneha Rath",
    role: "Operations head",
    company: "Apex",
    quote:
      "Per-vendor card caps ended the surprise ad-spend bills. I freeze a card from my phone and nobody has to ask twice.",
    metric: "0",
    metricLabel: "Over-budget surprises since March",
    tags: ["Cards", "Budgets", "Controls"],
    bg: "#a3bc82",
    fg: "#1c2e14",
  },
  {
    name: "Rohit Nayak",
    role: "CTO",
    company: "Peakline",
    quote:
      "The Node SDK took one afternoon and the sandbox webhooks behaved exactly like production. That almost never happens.",
    metric: "1 afternoon",
    metricLabel: "From install to live",
    tags: ["API", "SDKs", "Webhooks"],
    bg: "#3d5a2a",
    fg: "#ffffff",
  },
];

const TAG_TINT = ["bg-[#e3ecf5] text-[#2b4a68]", "bg-[#f5e3e6] text-[#7a2f3d]", "bg-[#e8f3c9] text-[#40561a]"];

const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-neutral-950" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === "l" ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"} />
  </svg>
);

export function Testimonials({
  id = "customers",
  items = TESTIMONIALS,
}: {
  id?: string;
  items?: Testimonial[];
}) {
  const [i, setI] = useState(0);
  const t = items[i];
  const go = (n: number) => setI((i + n + items.length) % items.length);

  return (
    <section id={id} className="scroll-mt-24 bg-white px-5 py-20 text-neutral-950 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="lg:pr-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-block rounded-full bg-[#27401f] px-5 py-2 text-sm font-medium text-white">
                  {t.company}
                </span>
                <blockquote className="mt-7 font-display text-[28px] font-[350] leading-[1.2] tracking-[-0.01em] text-neutral-950 sm:text-[34px]">
                  “{t.quote}”
                </blockquote>
                <p className="mt-5 text-[15px] text-neutral-600">
                  <span className="font-medium text-neutral-950">{t.name}</span>, {t.role} at {t.company}
                </p>
                <TLink
                  href="/contact"
                  className="mt-7 inline-flex h-12 items-center rounded-2xl bg-[#f6f6f6] px-7 text-[15px] font-semibold text-neutral-950 transition-colors hover:bg-[#eef3e2]"
                >
                  Read the story
                </TLink>
                <div className="mt-12 flex flex-wrap gap-2.5">
                  {t.tags.map((g, k) => (
                    <span key={g} className={`rounded-full px-4 py-2 text-sm ${TAG_TINT[k % 3]}`}>
                      {g}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[28px] transition-colors duration-500" style={{ background: t.bg, color: t.fg }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 p-7 sm:p-10"
                >
                  <p className="font-display text-[56px] font-[350] leading-none tracking-[-0.02em] sm:text-[84px]">
                    {t.company}
                  </p>
                  <div className="absolute inset-x-7 bottom-7 rounded-2xl bg-white p-5 text-neutral-950 shadow-[0_16px_40px_rgb(0_0_0/0.18)] sm:inset-x-auto sm:bottom-10 sm:right-10 sm:w-[300px]">
                    <p className="text-xs text-neutral-600">{t.metricLabel}</p>
                    <p className="mt-1 font-display text-4xl font-[350] leading-none tracking-[-0.01em]">{t.metric}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <button
              type="button"
              aria-label="Previous story"
              onClick={() => go(-1)}
              className="absolute -left-5 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_6px_20px_rgb(0_0_0/0.12)] transition-transform hover:scale-105 lg:grid"
            >
              <Arrow dir="l" />
            </button>
            <button
              type="button"
              aria-label="Next story"
              onClick={() => go(1)}
              className="absolute -right-5 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_6px_20px_rgb(0_0_0/0.12)] transition-transform hover:scale-105 lg:grid"
            >
              <Arrow dir="r" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button type="button" aria-label="Previous story" onClick={() => go(-1)} className="grid size-10 place-items-center rounded-full bg-[#f6f6f6] lg:hidden">
            <Arrow dir="l" />
          </button>
          <div role="tablist" aria-label="Customer stories" className="flex gap-2">
            {items.map((p, k) => (
              <button
                key={p.name}
                role="tab"
                type="button"
                aria-selected={k === i}
                aria-label={`${p.company} story`}
                onClick={() => setI(k)}
                className={`h-2 rounded-full transition-all duration-300 ${k === i ? "w-6 bg-neutral-950" : "w-2 bg-neutral-300 hover:bg-neutral-400"}`}
              />
            ))}
          </div>
          <button type="button" aria-label="Next story" onClick={() => go(1)} className="grid size-10 place-items-center rounded-full bg-[#f6f6f6] lg:hidden">
            <Arrow dir="r" />
          </button>
        </div>
      </div>
    </section>
  );
}
