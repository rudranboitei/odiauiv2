"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";

const DEFAULT_TOPICS = ["Talk to sales", "Product support", "Developers and API", "Partnerships", "Something else"];
const field =
  "h-12 w-full rounded-2xl border border-black/[0.06] bg-[#f6f6f6] px-4 text-[15px] text-neutral-950 transition-colors placeholder:text-neutral-400 hover:border-black/25 focus:border-neutral-950 focus:outline-none";

export type ContactFormValues = {
  name: string;
  email: string;
  company: string;
  topic: string;
  message: string;
};

export type ContactFormProps = {
  topics?: string[];
  successTitle?: string;
  successDescription?: string;
  onSubmit?: (values: ContactFormValues) => void | Promise<void>;
  className?: string;
};

export function ContactForm({
  topics = DEFAULT_TOPICS,
  successTitle,
  successDescription = "Someone from the team will reply within one working day. Urgent payment issue? Use in-app chat for the fastest answer.",
  onSubmit,
  className = "",
}: ContactFormProps) {
  const [sent, setSent] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values: ContactFormValues = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      topic: String(data.get("topic") ?? topics[0] ?? ""),
      message: String(data.get("message") ?? ""),
    };

    try {
      setSubmitting(true);
      await onSubmit?.(values);
      setSent(values.name.split(" ")[0] || "there");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <motion.div
          key="ok"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-3xl bg-[#eef3e2] p-8 sm:p-10 ${className}`}
        >
          <h2 className="text-3xl tracking-[-0.01em] text-neutral-950">
            {successTitle ?? `Thanks, ${sent}. We have your message.`}
          </h2>
          <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-neutral-700">
            {successDescription}
          </p>
          <button
            type="button"
            onClick={() => setSent(null)}
            className="mt-6 text-sm font-semibold text-[#27401f] underline underline-offset-4"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className={`grid gap-5 rounded-[28px] bg-white p-6 text-neutral-950 shadow-[0_20px_60px_rgb(0_0_0/0.06)] sm:grid-cols-2 sm:p-9 ${className}`}
        >
          <label className="grid gap-2 text-sm font-medium">
            Full name
            <input name="name" required autoComplete="name" placeholder="Alex Morgan" className={field} />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Work email
            <input name="email" type="email" required autoComplete="email" placeholder="alex@company.com" className={field} />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Company <span className="sr-only">(optional)</span>
            <input name="company" autoComplete="organization" placeholder="Optional" className={field} />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            What is it about?
            <select
              name="topic"
              defaultValue={topics[0]}
              className={`${field} appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23737373' stroke-width='1.75' stroke-linecap='round'%3E%3Cpath d='M3 6l5 5 5-5'/%3E%3C/svg%3E\")",
              }}
            >
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium sm:col-span-2">
            Message
            <textarea name="message" required rows={6} placeholder="Tell us what you are trying to do." className={`${field} h-auto resize-y py-3 leading-relaxed`} />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
            <p className="max-w-[40ch] text-sm text-neutral-500">We only use your details to reply to this message.</p>
            <button
              type="submit"
              disabled={submitting}
              className="h-12 rounded-full bg-neutral-950 pl-7 pr-1.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#27401f] disabled:opacity-60"
            >
              <span className="flex items-center gap-3">
                {submitting ? "Sending..." : "Send message"}
                <span className="grid size-9 place-items-center rounded-full bg-white text-neutral-950">
                  <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-none stroke-current" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                </span>
              </span>
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
