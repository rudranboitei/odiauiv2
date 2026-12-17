"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";

/**
 * Faq: two-column FAQ section for a fintech landing page.
 * Left: sticky heading, short description and a support CTA.
 * Right: hairline accordion.
 *
 * Plain Tailwind utilities, no theme tokens. To rebrand, find/replace:
 *   #4f7036  accent
 *   #f8f9f6  section background
 *
 * All content comes from props. Defaults are placeholders, so replace them
 * with your real answers before shipping.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export type FaqItem = {
  q: string;
  a: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "How fast do payouts settle?",
    a: "IMPS and UPI payouts settle in under two seconds on average, 24/7 including bank holidays. NEFT and RTGS batches process automatically on standard banking rails with instant UTR tracking.",
  },
  {
    q: "Do I need a new bank account to get started?",
    a: "No. Connect your existing HDFC, ICICI, Axis, Kotak, or SBI current account in minutes via secure bank APIs, or open a dedicated virtual payout ledger directly inside Dunepay.",
  },
  {
    q: "How are taxes and compliance handled?",
    a: "Every vendor bill and payroll cycle extracts GSTIN details, matches input tax credits, deducts the right TDS section, and exports clean ledgers ready for Tally or Zoho Books.",
  },
  {
    q: "How do approvals and spending controls work?",
    a: "Set approval thresholds by amount or department, issue virtual corporate cards with per-vendor monthly caps, and freeze any card in one tap without disrupting the rest of your team.",
  },
  {
    q: "Can I switch plans or cancel anytime?",
    a: "Yes. Upgrade, downgrade, or cancel any time from workspace settings. Unused annual months are prorated back to your account automatically with zero exit fees.",
  },
];

export type FaqProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  /** Optional highlighted last part of the title. */
  accent?: string;
  description?: string;
  faqs?: FaqItem[];
  /** Index of the item open on first render. `null` = all closed. */
  defaultOpen?: number | null;
  className?: string;
};

export function Faq({
  id = "faq",
  eyebrow = "FAQ",
  title = "Frequently asked",
  accent = "questions",
  description = "Everything you need to know before getting started. Can't find it here? Reach out and we'll help.",
  faqs = FAQ_ITEMS,
  defaultOpen = 0,
  className = "",
}: FaqProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const reduceMotion = useReducedMotion();
  const uid = useId();

  return (
    <section
      id={id}
      aria-labelledby={`${uid}-title`}
      className={`scroll-mt-24 border-t border-black/[0.06] bg-[#f8f9f6] px-5 py-20 text-neutral-950 md:py-28 ${className}`}
    >
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#4f7036]">{eyebrow}</p>
          <h2
            id={`${uid}-title`}
            className="mt-3 text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl"
          >
            {title}
            {accent && ` ${accent}`}
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600 sm:text-base">
            {description}
          </p>
        </div>

        <div className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${uid}-panel-${i}`;
            const buttonId = `${uid}-button-${i}`;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-neutral-950 sm:py-6 sm:text-lg"
                  >
                    <span>{item.q}</span>
                    <motion.svg
                      aria-hidden
                      viewBox="0 0 16 16"
                      className="size-4 shrink-0 fill-none stroke-neutral-500"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE }}
                    >
                      <path d="M8 2.5v11M2.5 8h11" />
                    </motion.svg>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.25, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-sm leading-relaxed text-neutral-600 sm:text-base">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Faq;
