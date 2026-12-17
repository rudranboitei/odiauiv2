"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PillButton } from "../hero-fintech/pill-button";

export type Plan = {
  name: string;
  blurb: string;
  monthly: number;
  yearly: number;
  cta: string;
  highlight?: string;
  featured?: boolean;
  features: string[];
};

export const PLANS: Plan[] = [
  {
    name: "Starter",
    blurb: "For freelancers and small teams getting started.",
    monthly: 0,
    yearly: 0,
    cta: "Start for free",
    highlight: "Free forever · No card needed",
    features: ["Up to 25 payments / month", "1 virtual card", "Basic spending insights", "Email support"],
  },
  {
    name: "Growth",
    blurb: "For growing businesses moving money every week.",
    monthly: 1499,
    yearly: 1199,
    cta: "Get Growth",
    highlight: "Most popular · Save 20% yearly",
    featured: true,
    features: ["Unlimited payments", "10 virtual cards", "Automated payroll", "Smart budgets & goals", "Priority chat support"],
  },
  {
    name: "Scale",
    blurb: "For teams needing controls, approvals, and reporting.",
    monthly: 4999,
    yearly: 3999,
    cta: "Talk to sales",
    highlight: "99.99% uptime · Dedicated SLA",
    features: ["Everything in Growth", "Multi-level approvals", "Custom reports & exports", "Dedicated account manager", "99.99% uptime SLA"],
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const Check = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={`mt-0.5 size-[18px] shrink-0 fill-none ${className}`} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" className="stroke-current opacity-25" />
    <path d="M7.5 12.5l3 3 6-6.5" className="stroke-current" />
  </svg>
);

const Bolt = () => (
  <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 shrink-0 fill-none stroke-current" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 1.5L3.5 9H8l-1 5.5L12.5 7H8l1-5.5z" />
  </svg>
);

/** Card wrapped with a single colored status/perk layer peeking cleanly from the bottom edge. */
function Layered({ dark, highlight, children }: { dark?: boolean; highlight?: string; children: React.ReactNode }) {
  return (
    <div className="relative isolate flex h-full flex-col pb-9">
      <div className="relative z-10 flex-1">{children}</div>
      <div
        aria-hidden={!highlight}
        className={`absolute inset-x-4 bottom-0 z-0 flex h-14 items-end justify-center rounded-b-[24px] px-4 pb-2.5 text-xs font-medium tracking-tight ${
          dark
            ? "bg-[#4f7036] text-white shadow-[0_14px_30px_rgb(39_64_31/0.28)]"
            : "border border-t-0 border-black/[0.06] bg-[#eef3e2] text-[#27401f]"
        }`}
      >
        {highlight && (
          <span className="inline-flex items-center gap-1.5 truncate">
            <Bolt />
            {highlight}
          </span>
        )}
      </div>
    </div>
  );
}

export function Pricing({
  eyebrow = "Pricing",
  title = "Simple pricing that grows with you",
  description = "No hidden fees. Switch plans or cancel any time.",
  plans = PLANS,
  ctaHref = "#contact",
}: { eyebrow?: string; title?: string; description?: string; plans?: Plan[]; ctaHref?: string }) {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="scroll-mt-24 bg-white px-5 py-20 text-neutral-950 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#4f7036]">{eyebrow}</p>
          <h2 className="mx-auto mb-3 mt-3 max-w-2xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
            {title}
          </h2>
          <p className="text-base text-neutral-600 sm:text-lg">{description}</p>

          <div className="relative mt-8 inline-flex rounded-full border border-black/[0.06] bg-[#f6f6f8] p-1 text-sm font-medium" role="tablist" aria-label="Billing period">
            {["Monthly", "Yearly"].map((label, i) => {
              const active = (i === 1) === yearly;
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setYearly(i === 1)}
                  className="relative rounded-full px-5 py-2"
                >
                  {active && (
                    <motion.span
                      layoutId="billing-pill"
                      className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-black/5"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {label}
                    {i === 1 && <em className="ml-1.5 text-xs font-semibold not-italic text-[#4f7036]">Save 20%</em>}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid items-stretch gap-8 md:grid-cols-3 md:gap-6">
          {plans.map((p, idx) => {
            const price = yearly ? p.yearly : p.monthly;
            const dark = !!p.featured;
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
                className="flex"
              >
                <div className="w-full">
                  <Layered dark={dark} highlight={p.highlight}>
                    <div
                      className={`relative flex h-full flex-col rounded-[28px] border p-7 ${
                        dark
                          ? "border-neutral-800 bg-neutral-950 text-white shadow-[0_24px_60px_rgb(10_10_10/0.22)]"
                          : "border-black/[0.08] bg-[#f6f6f8] text-neutral-950"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                        {dark && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-[#b4cc82]">
                            <span className="size-1.5 rounded-full bg-emerald-400" />
                            Popular
                          </span>
                        )}
                      </div>
                      <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/65" : "text-neutral-600"}`}>{p.blurb}</p>

                      <div className="mt-6 flex items-end gap-1.5">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={String(yearly)}
                            initial={{ y: 12, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -12, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl"
                          >
                            {price === 0 ? "Free" : `₹${price.toLocaleString("en-IN")}`}
                          </motion.span>
                        </AnimatePresence>
                        {price !== 0 && (
                          <span className={`mb-1 text-sm ${dark ? "text-white/50" : "text-neutral-500"}`}>/ month</span>
                        )}
                      </div>
                      <p className={`mt-1 h-5 text-xs ${dark ? "text-white/45" : "text-neutral-500"}`}>
                        {price !== 0 && yearly ? "Billed yearly" : "\u00A0"}
                      </p>

                      <ul className={`mt-5 space-y-3 border-t pt-6 text-[15px] ${dark ? "border-white/10" : "border-black/[0.08]"}`}>
                        {p.features.map((f) => (
                          <li key={f} className="flex gap-2.5">
                            <Check className={dark ? "text-[#97b16f]" : "text-[#4f7036]"} />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-8">
                        <PillButton href={ctaHref} tone={dark ? "light" : "dark"} className="flex w-full">
                          {p.cta}
                        </PillButton>
                      </div>
                    </div>
                  </Layered>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs text-neutral-500 sm:text-sm">
          All plans include 256-bit encryption, RBI-compliant payment rails, and automated GST &amp; TDS exports.
        </p>
      </div>
    </section>
  );
}
