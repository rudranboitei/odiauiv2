import type { Metadata } from "next";
import { Cta } from "@/components/fintech/cta";
import { CountUp } from "@/components/motion/count-up";
import { SplitText } from "@/components/motion/split-text";
import { PillButton } from "@/components/hero-fintech/pill-button";
import { PhoneMockup } from "@/components/hero-fintech/phone-mockup";
import { TeamCarousel } from "@/components/fintech/team-carousel";

export const metadata: Metadata = { title: "About" };

const STATS = [
  { to: 12000, suffix: "+", label: "Businesses on Dunepay" },
  { to: 3100, prefix: "₹", suffix: " Cr", label: "Moved through the platform" },
  { to: 1.4, suffix: " s", decimals: 1, label: "Median settlement time" },
  { to: 99.99, suffix: "%", decimals: 2, label: "API uptime in 2026" },
];

const TIMELINE = [
  ["2022", "Two ex-bankers start Dunepay in a Bhubaneswar co-working space, with one goal: pay a vendor in seconds."],
  ["2023", "IMPS and UPI payouts go live. The first 500 businesses move their vendor payments over."],
  ["2024", "Payroll arrives with automatic TDS and GST matching, plus exports for Tally and Zoho Books."],
  ["2025", "The public API and SDKs launch, so other products can embed payouts and approvals."],
  ["2026", "Dunepay 2.0: virtual cards, budgets and a redesigned mobile app."],
];

const VALUES = [
  { title: "Speed you can measure", text: "Payouts settle in about two seconds, any day of the year, and we publish our uptime." },
  { title: "Compliance by default", text: "GST matching, TDS sections and ledger exports run on every payment, so month-end is a review, not a project." },
  { title: "Controls that stay out of the way", text: "Approvals, card caps and budgets are rules you set once. Your team keeps moving." },
];

const EXPERTISE = [
  { t: "Payments", d: "IMPS, UPI, NEFT and RTGS from one balance, settled in seconds.", icon: <path d="M13 2L4 14h7l-1 8 9-12h-7z" /> },
  { t: "Payroll", d: "Salaries, contractors and TDS in a single approved run.", icon: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.7-4 3.5-6 7-6s6.3 2 7 6" /></> },
  { t: "Compliance", d: "GST matching and ledger exports that your CA can trust.", icon: <><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5L15.5 10" /></> },
];

const TEAM = [
  ["Priyanka Behera", "Co-founder and CEO"], ["Soumya Panda", "Co-founder and CTO"], ["Debasis Jena", "Head of compliance"], ["Riya Mohanty", "Design lead"],
  ["Arjun Das", "Engineering"], ["Kiran Patra", "Payments infrastructure"], ["Ananya Mishra", "Customer support"], ["Tanmay Sahu", "Developer experience"],
];

export default function AboutPage() {
  return (
    <>
      <section className="px-3 pt-3 sm:px-4">
        <div className="mx-auto grid max-w-[1400px] gap-10 overflow-hidden rounded-[36px] bg-[#eef3e2] px-5 pb-12 pt-32 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:pb-16 lg:pt-40">
          <div className="flex flex-col justify-between gap-12">
            <SplitText as="h1" trigger="load" delay={0.5} className="max-w-[13ch] text-[48px] leading-[1.06] sm:text-[60px] lg:text-[70px] lg:leading-[74px]">
              Finance software that respects your time
            </SplitText>
            <ul className="flex max-w-[480px] flex-wrap gap-2.5">
              {[["Fast payouts", "#b4cc82"], ["Compliant", "#f2b8c6"], ["Built in India", "#dcc08a"], ["Developer friendly", "#a9d1f0"], ["Calm by design", "#d6e2bf"]].map(([t, c]) => (
                <li key={t} className="inline-flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 text-sm text-neutral-800"><span className="size-5 rounded-full" style={{ background: c }} />{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="relative h-[340px] overflow-hidden rounded-3xl bg-[#27401f] sm:h-[420px]">
              <div className="absolute left-1/2 top-10 origin-top -translate-x-1/2 scale-[.62] sm:scale-[.72]"><PhoneMockup variant="transfers" /></div>
            </div>
            <p className="mt-7 max-w-[34ch] font-display text-[28px] font-[350] leading-[1.2] text-neutral-950">Dunepay started in Bhubaneswar with one frustration: paying a vendor took a dozen tabs.</p>
            <div className="mt-6"><PillButton href="/contact">Book a call</PillButton></div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/[0.08] bg-[#f8f9f6] px-5 py-14 md:py-20">
        <dl className="mx-auto grid max-w-[1200px] gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="order-2 mt-2 text-[15px] text-neutral-600">{s.label}</dt>
              <dd className="font-display text-5xl font-[350] tracking-[-0.01em] text-[#27401f] sm:text-6xl">
                <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[360px_1fr] lg:gap-16">
          <div className="hidden overflow-hidden rounded-3xl bg-[#d6e2bf] lg:block"><div className="relative h-full min-h-[420px]"><div className="absolute left-1/2 top-12 origin-top -translate-x-1/2 scale-[.6]"><PhoneMockup variant="payroll" /></div></div></div>
          <div>
            <SplitText className="max-w-[20ch] text-[34px] leading-[1.1] sm:text-5xl sm:leading-[1.08]">We bring payments, payroll and compliance together so teams run smoother and grow stronger.</SplitText>
            <ul className="mt-12 grid gap-8 sm:grid-cols-3">
              {EXPERTISE.map((e) => (
                <li key={e.t}>
                  <span className="grid size-11 place-items-center rounded-xl bg-[#27401f]"><svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-[#b4cc82]" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">{e.icon}</svg></span>
                  <h3 className="mt-5 text-2xl leading-tight">{e.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{e.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SplitText className="max-w-[12ch] text-[36px] leading-[1.05] tracking-[-0.01em] sm:text-5xl">How we got here</SplitText>
          <ol className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {TIMELINE.map(([y, t]) => (
              <li key={y} className="grid gap-2 py-6 sm:grid-cols-[96px_1fr] sm:gap-6">
                <span className="font-display text-2xl font-[350] tracking-[-0.01em] text-[#4f7036]">{y}</span>
                <p className="max-w-[52ch] text-base leading-relaxed text-neutral-700">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-black/[0.08] bg-[#f8f9f6] px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SplitText className="max-w-[12ch] text-[36px] leading-[1.05] tracking-[-0.01em] sm:text-5xl">What we hold ourselves to</SplitText>
          <ul className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {VALUES.map((v) => (
              <li key={v.title} className="py-7">
                <h3 className="text-xl tracking-[-0.01em] sm:text-2xl">{v.title}</h3>
                <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-neutral-600">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <TeamCarousel people={TEAM as unknown as [string, string][]} />
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-black/[0.08] p-8 sm:p-10">
            <div>
              <h3 className="text-2xl tracking-[-0.01em] sm:text-3xl">We are hiring in Bhubaneswar</h3>
              <p className="mt-2 max-w-[46ch] text-base text-neutral-600">Engineers, designers and support leads who care about getting money moving without the busywork.</p>
            </div>
            <PillButton href="/contact">Say hello</PillButton>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
