"use client";

import { useId, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { EASE, Mask, RevealText, useReveal } from "./splitly-motion";

export type SplitlyFaqItem = { q: string; a: string };

export type FaqItem = SplitlyFaqItem;

export type SplitlyFaqProps = {
  brand?: string;
  items?: SplitlyFaqItem[];
  /** Placeholder, replace with your real support address */
  supportEmail?: string;
  className?: string;
};

export type FaqProps = SplitlyFaqProps;

/* Placeholder copy: edit to match what the product really does */
export const DEFAULT_FAQ: SplitlyFaqItem[] = [
  {
    q: "How does Splitly split an expense?",
    a: "Choose who paid, then split equally, by percentage or by the exact amount for each person. The balance updates the moment you save.",
  },
  {
    q: "Can I add an expense without typing it?",
    a: "Yes. Type it, say it aloud or photograph the receipt, then check the amount and the split before saving.",
  },
  {
    q: "Does it work without an internet connection?",
    a: "You can log expenses offline. They sync to everyone in the group as soon as you are back online.",
  },
  {
    q: "Do my friends need the app too?",
    a: "No. You can add people by name and track what they owe even if they never install Splitly. Invite them whenever you like so they can see the group themselves.",
  },
  {
    q: "Does Splitly move money between us?",
    a: "No. It works out who owes whom in the fewest payments. You pay each other by UPI, cash or any way you prefer, then mark the balance as settled.",
  },
  {
    q: "Can one trip use more than one currency?",
    a: "Yes. Log each expense in the currency you paid in, and the balances are shown in the currency your group uses.",
  },
  {
    q: "Is Splitly free?",
    a: "Groups, expenses and balances are free to get started. Check the PRO page for anything extra before you upgrade.",
  },
];

export function SplitlyFaq({
  brand = "Splitly",
  items = DEFAULT_FAQ,
  supportEmail = "support@splitly.app",
  className = "",
}: SplitlyFaqProps) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);
  const { ref: listRef, show } = useReveal("-5% 0px");

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="faq"
        aria-labelledby={`${uid}-title`}
        className={`bg-white pb-20 pt-10 text-ink antialiased md:pb-32 md:pt-16 ${className}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        <div className="page-container grid gap-12 md:grid-cols-[18rem_minmax(0,1fr)] md:gap-x-24">
          {/* heading */}
          <div className="min-w-0 md:sticky md:top-28 md:self-start">
            <RevealText as="h2" id={`${uid}-title`} className="type-h2">
              {`Questions about ${brand}, answered.`}
            </RevealText>
            <Mask delay={0.2} className="mt-4">
              <p className="type-lead text-sub">
                Can’t find what you need? Write to us and a real person will reply.
              </p>
            </Mask>
            <Mask delay={0.3} className="mt-7">
              <a
                href={`mailto:${supportEmail}`}
                className="type-label inline-flex h-12 items-center whitespace-nowrap rounded-full bg-ink px-6 text-white transition-colors duration-200 hover:bg-accent"
              >
                Email support
              </a>
            </Mask>
          </div>

          {/* accordion */}
          <ul ref={listRef as never} className="min-w-0">
            {items.map((item, i) => {
              const isOpen = open === i;
              const btnId = `${uid}-q-${i}`;
              const panelId = `${uid}-a-${i}`;
              return (
                <li key={item.q} className="relative">
                  {/* the divider draws itself in, one after the other */}
                  <motion.i
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px origin-left bg-ink/15"
                    initial={{ scaleX: 0 }}
                    animate={show ? { scaleX: 1 } : undefined}
                    transition={{ duration: 1.1, delay: i * 0.07, ease: EASE.out }}
                  />
                  <h3 className="m-0">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className={`group type-h3 flex min-h-16 w-full items-center justify-between gap-6 rounded-md py-4 text-left transition-colors duration-200 ${
                        isOpen ? "text-ink" : "text-ink/80 hover:text-ink"
                      }`}
                    >
                      <span className="min-w-0 text-pretty">{item.q}</span>
                      <span
                        aria-hidden
                        className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                          isOpen ? "bg-ink text-white" : "bg-surface-2 text-ink group-hover:bg-ink/15"
                        }`}
                      >
                        <motion.svg
                          viewBox="0 0 24 24"
                          className="size-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.4, ease: EASE.out }}
                        >
                          <path d="M12 5v14M5 12h14" />
                        </motion.svg>
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.5, ease: EASE.out },
                          opacity: { duration: 0.35, delay: isOpen ? 0.08 : 0 },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="type-body max-w-[60ch] pb-6 pr-14 text-sub">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
            <li aria-hidden className="relative h-px">
              <motion.i
                className="absolute inset-0 origin-left bg-ink/15"
                initial={{ scaleX: 0 }}
                animate={show ? { scaleX: 1 } : undefined}
                transition={{ duration: 1.1, delay: items.length * 0.07, ease: EASE.out }}
              />
            </li>
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}

export { SplitlyFaq as Faq };
export default SplitlyFaq;
