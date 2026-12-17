"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type FormEvent } from "react";
import { PhoneMockup } from "../hero-fintech/phone-mockup";

/**
 * Cta: single-surface app download section for a fintech landing page.
 * The section itself is the colored block (no nested card). The phone mockup
 * sits flush with the bottom edge and is cropped by it.
 *
 * Plain Tailwind utilities. To rebrand, find/replace:
 *   #a3bc82  section background
 *   #27401f  highlighted words
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export type CtaProps = {
  id?: string;
  title?: string;
  /** Optional highlighted part of the title, shown after `title`. */
  highlight?: string;
  description?: string;
  className?: string;
};

export function Cta({
  id = "contact",
  title = "Run your business finances from",
  highlight = "one app.",
  description = "Send invoices, run payroll, and track every rupee from anywhere on mobile and web.",
  className = "",
}: CtaProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmitted(trimmed);
    setEmail("");
  };

  const reveal = (distance: number, duration: number) =>
    reduceMotion
      ? {}
      : {
        initial: { opacity: 0, y: distance },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-10%" },
        transition: { duration, ease: EASE },
      };

  return (
    <section
      id={id}
      className={`scroll-mt-24 overflow-hidden bg-[#a3bc82] px-5 pt-14 text-neutral-950 sm:px-8 sm:pt-20 lg:pt-0 ${className}`}
    >
      <div className="mx-auto grid max-w-[1200px] items-end gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <motion.div {...reveal(18, 0.65)} className="lg:self-center lg:py-20">
          <h2 className="max-w-lg text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-[46px]">
            {title}
            {highlight && <span className="text-[#27401f]"> {highlight}</span>}
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-900/75 sm:text-base">
            {description}
          </p>

          {submitted ? (
            <div className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-medium text-neutral-950 shadow-[0_8px_24px_rgb(0_0_0/0.08)] ring-1 ring-black/[0.06]">
              <span>Invite sent to {submitted}</span>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="text-xs font-semibold text-[#27401f] hover:underline"
              >
                Change
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-7 flex max-w-md flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-1.5 sm:rounded-full sm:bg-white sm:p-1.5 sm:shadow-[0_8px_24px_rgb(0_0_0/0.08)] sm:ring-1 sm:ring-black/[0.06] sm:focus-within:ring-2 sm:focus-within:ring-neutral-950/25"
            >
              <label htmlFor={`${id}-email`} className="sr-only">
                Work email
              </label>
              <input
                id={`${id}-email`}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email"
                className="h-12 w-full appearance-none rounded-full border-0 bg-white px-5 text-sm text-neutral-950 shadow-[0_8px_24px_rgb(0_0_0/0.06)] ring-1 ring-black/[0.06] placeholder:text-neutral-500 focus:ring-2 focus:ring-neutral-950/25 focus:outline-none sm:h-10 sm:min-w-0 sm:flex-1 sm:bg-transparent sm:px-4 sm:shadow-none sm:ring-0 sm:focus:ring-0"
              />
              <button
                type="submit"
                className="h-12 w-full shrink-0 rounded-full bg-neutral-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 sm:h-10 sm:w-auto"
              >
                Get access
              </button>
            </form>
          )}
        </motion.div>

        <motion.div
          {...reveal(28, 0.75)}
          className="mx-auto h-[280px] w-[274px] overflow-hidden sm:h-[330px] sm:w-[312px] lg:ml-auto lg:mr-0 lg:h-[380px] lg:w-[330px]"
        >
          <div className="origin-top-left scale-[0.72] sm:scale-[0.82] lg:scale-[0.868]">
            <PhoneMockup variant="transfers" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Cta;
