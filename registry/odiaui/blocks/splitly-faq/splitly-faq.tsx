"use client";

import { useId, useState } from "react";
import { MotionConfig, motion } from "motion/react";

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

/* ------------------------------------------------------------------ */
/* Tokens (same warm neutral set as the other sections)                 */
/* ------------------------------------------------------------------ */
const TOKENS =
  "[--ink:#121211] [--sub:#5f5f5c] [--mute:#6f6f6b] [--surface:#f6f5f2] [--surface2:#ebeae6] [--line:rgba(60,45,30,.1)] [--accent-line:#ef6a45]";

const T = {
  h2: "text-[clamp(1.75rem,1.2rem+1.9vw,2.25rem)] font-normal leading-[1.1] tracking-[-.03em] text-balance text-(--ink)",
  lead: "text-[1.0625rem] font-normal leading-[1.45] text-(--sub) text-pretty",
  label: "text-[1.0625rem] font-medium leading-[1.35]",
  body: "text-base font-normal leading-[1.55] text-(--sub) text-pretty",
} as const;

const EASE_OUT = [0.2, 0.7, 0.2, 1] as const;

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

/* ------------------------------------------------------------------ */
export function SplitlyFaq({
  brand = "Splitly",
  items = DEFAULT_FAQ,
  supportEmail = "support@splitly.app",
  className = "",
}: SplitlyFaqProps) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);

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
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&display=swap" />
      <section
        id="faq"
        aria-labelledby={`${uid}-title`}
        className={`w-full bg-white px-6 py-16 font-['Figtree',system-ui,sans-serif] text-(--ink) antialiased selection:bg-(--accent-line)/25 selection:text-(--ink) md:py-[104px] ${TOKENS} ${className}`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        <div className="mx-auto grid w-full max-w-[804px] gap-10 md:grid-cols-[278px_minmax(0,1fr)] md:gap-x-[100px]">
          {/* heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="min-w-0 md:sticky md:top-24 md:self-start"
          >
            <h2 id={`${uid}-title`} className={T.h2}>
              Questions about {brand}, answered.
            </h2>
            <p className={`mt-3 ${T.lead}`}>
              Can’t find what you need? Write to us and a real person will reply.
            </p>
            <motion.a
              href={`mailto:${supportEmail}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              className="mt-6 inline-flex h-11 items-center whitespace-nowrap rounded-full border border-(--line) bg-white px-5 text-base font-medium text-(--ink) outline-offset-2 transition-colors duration-150 hover:bg-(--surface) focus-visible:outline-2 focus-visible:outline-(--ink)"
            >
              Email support
            </motion.a>
          </motion.div>

          {/* accordion */}
          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT }}
            className="min-w-0 border-b border-(--line)"
          >
            {items.map((item, i) => {
              const isOpen = open === i;
              const btnId = `${uid}-q-${i}`;
              const panelId = `${uid}-a-${i}`;
              return (
                <motion.li
                  key={item.q}
                  layout="position"
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  className="border-t border-(--line)"
                >
                  <h3 className="m-0">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className={`group flex min-h-14 w-full items-center justify-between gap-6 rounded-md py-3 text-left outline-offset-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-(--ink) ${T.label} ${isOpen ? "text-(--ink)" : "text-(--ink)/85 hover:text-(--ink)"}`}
                    >
                      <span className="min-w-0 text-pretty">{item.q}</span>
                      <motion.span
                        aria-hidden
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: EASE_OUT }}
                        className="grid size-8 shrink-0 place-items-center rounded-full bg-(--surface2) text-(--ink) transition-colors duration-150 group-hover:bg-[#e2e0da]"
                      >
                        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </motion.span>
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.05, ease: EASE_OUT }}
                        className={`max-w-[60ch] pb-5 pr-14 ${T.body}`}
                      >
                        {item.a}
                      </motion.p>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}

export { SplitlyFaq as Faq };
export default SplitlyFaq;
