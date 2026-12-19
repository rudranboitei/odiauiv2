"use client";

import { SplitText } from "@/components/motion/split-text";
import { TLink } from "@/components/motion/page-transition";

const Tag = ({ children }: { children: string }) => (
  <span className="rounded-full border border-black/[0.1] bg-white px-3 py-1 text-[13px] text-neutral-600">
    {children}
  </span>
);

const Rows = ({ n = 2 }: { n?: number }) => (
  <>
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} className="mt-2.5 flex items-center gap-2.5">
        <span className="size-6 rounded-lg bg-[#eef3e2]" />
        <span className="h-2 flex-1 rounded-full bg-neutral-200" />
        <span className="h-2 w-8 rounded-full bg-neutral-300" />
      </div>
    ))}
  </>
);

function PayrollArt() {
  return (
    <div className="relative grid h-full place-items-center bg-[#d6e2bf]">
      <div className="w-[62%] rounded-2xl bg-white p-4 shadow-[0_12px_30px_rgb(39_64_31/0.15)]">
        <div className="flex items-center gap-3">
          <svg aria-hidden viewBox="0 0 50 50" className="size-12">
            <circle cx="25" cy="25" r="19" fill="none" stroke="#eef3e2" strokeWidth="7" />
            <circle
              cx="25"
              cy="25"
              r="19"
              fill="none"
              stroke="#27401f"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="119"
              strokeDashoffset="22"
              transform="rotate(-90 25 25)"
            />
          </svg>
          <div>
            <p className="font-display text-xl leading-none text-neutral-950">28 / 28</p>
            <p className="mt-1 text-xs">approved</p>
          </div>
        </div>
        <Rows />
      </div>
      <span className="absolute right-6 top-6 rounded-full bg-[#27401f] px-3 py-1 text-xs font-medium text-white">
        Run #24
      </span>
    </div>
  );
}

function CardsArt() {
  return (
    <div className="relative grid h-full place-items-center overflow-hidden bg-[#27401f]">
      <div className="absolute h-[58%] w-[56%] -rotate-[8deg] rounded-2xl bg-[#4f7036]" />
      <div className="relative h-[58%] w-[56%] rotate-[5deg] rounded-2xl bg-[#a3bc82] p-4 shadow-[0_14px_30px_rgb(0_0_0/0.25)]">
        <div className="h-5 w-7 rounded bg-[#dcc08a]" />
        <p className="mt-6 text-sm tracking-[0.14em] text-[#27401f]">•••• 4821</p>
        <p className="mt-1 text-xs text-[#27401f]/70">AWS Cloud · cap ₹2.5L</p>
      </div>
    </div>
  );
}

function InvoiceArt() {
  return (
    <div className="relative grid h-full place-items-center bg-[#eef3e2]">
      <div className="w-[52%] rounded-2xl bg-white p-4 shadow-[0_12px_30px_rgb(39_64_31/0.12)]">
        <div className="flex items-center justify-between">
          <span className="text-xs">INV-1042</span>
          <span className="rounded-full bg-[#d6e2bf] px-2 py-0.5 text-[11px] font-medium text-[#27401f]">Paid</span>
        </div>
        <p className="mt-3 font-display text-2xl text-neutral-950">₹48,000</p>
        <Rows n={3} />
      </div>
    </div>
  );
}

const ITEMS = [
  {
    art: <PayrollArt />,
    tags: ["Payroll", "TDS", "Automatic"],
    title: "Payroll that runs itself",
    text: "Salaries, contractor payouts and TDS deductions in a single approved run.",
    price: "From ₹1,199 / month",
    href: "/pricing",
  },
  {
    art: <CardsArt />,
    tags: ["Cards", "Budgets", "Controls"],
    title: "Virtual cards with caps",
    text: "Issue a card per vendor, set a monthly limit and freeze it in one tap.",
    price: "10 cards included",
    href: "/pricing",
  },
  {
    art: <InvoiceArt />,
    tags: ["Invoices", "GST", "UPI"],
    title: "Invoices that get paid",
    text: "GST-ready invoices with a UPI link, so customers pay without a reminder.",
    price: "Free to start",
    href: "/pricing",
  },
];

export function Popular({
  id = "popular",
  title = "Popular with growing teams",
}: {
  id?: string;
  title?: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 bg-white px-5 py-20 text-neutral-950 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <SplitText className="mb-12 max-w-[14ch] text-[40px] leading-[1.06] sm:text-[56px] sm:leading-[60px]">
          {title}
        </SplitText>
        <ul className="grid gap-5 md:grid-cols-3">
          {ITEMS.map((c) => (
            <li key={c.title}>
              <TLink
                href={c.href}
                className="group flex h-full flex-col rounded-[28px] bg-[#f6f6f6] p-3 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-[20px]">{c.art}</div>
                <div className="flex flex-1 flex-col px-3 pb-4 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  <h3 className="mt-5 text-[28px] leading-[1.1]">{c.title}</h3>
                  <p className="mt-2.5 max-w-[34ch] text-[15px] leading-relaxed text-neutral-600">{c.text}</p>
                  <p className="mt-auto pt-8 font-display text-2xl text-neutral-950">{c.price}</p>
                </div>
              </TLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
