import type { Metadata } from "next";
import { Cta } from "@/components/fintech/cta";
import { Integrations } from "@/components/fintech/integrations";
import { PillButton } from "@/components/hero-fintech/pill-button";
import { SplitText } from "@/components/motion/split-text";
import { CodeBlock } from "@/components/ui/code-block";
import { AUTH, INSTALL, PAYOUT, WEBHOOK } from "@/lib/snippets";

export const metadata: Metadata = { title: "Developers" };

const STEPS = [
  { id: "install", title: "Install the SDK", text: "Pick the package for your language. Every SDK is typed and ships with the same method names.", tabs: INSTALL },
  { id: "authenticate", title: "Authenticate", text: "Create a secret key in the dashboard. Keys starting with dp_test_ only touch the sandbox. Keep keys on your server.", tabs: AUTH },
  { id: "payout", title: "Create your first payout", text: "Amounts are in paise. Add an idempotency key so a retry can never pay twice.", tabs: PAYOUT },
  { id: "webhooks", title: "Listen for the result", text: "Payouts settle asynchronously. Verify the signature, then update your own records when the event arrives.", tabs: WEBHOOK },
];

const SDKS = [
  ["Node.js", "@dunepay/node"], ["Python", "dunepay"], ["PHP", "dunepay/dunepay-php"], ["Java", "in.dunepay:dunepay-java"],
  ["Go", "github.com/dunepay/dunepay-go"], ["Ruby", "dunepay"], [".NET", "Dunepay.Net"],
];

const PLUGINS = [
  ["Shopify", "Pay suppliers and refund customers from your store admin."],
  ["WooCommerce", "Reconcile orders against settlements automatically."],
  ["Tally and Zoho Books", "Push vouchers and ledgers after every payment."],
  ["Flutter and React Native", "Embed approvals and balances in your own mobile app."],
  ["Zapier", "Trigger a payout when a row, form or ticket changes."],
];

const EVENTS = [
  ["payout.settled", "Money reached the beneficiary. Includes the UTR."],
  ["payout.failed", "The bank rejected the payout. Includes a reason code."],
  ["invoice.paid", "A customer paid an invoice through a payment link."],
  ["payroll.completed", "A payroll run finished and every salary settled."],
  ["approval.requested", "A payment is waiting for someone to approve it."],
  ["card.frozen", "A virtual card was frozen, by a person or by a rule."],
];

const API = [
  ["POST", "/v1/payouts", "Create a payout to a vendor or team member"],
  ["GET", "/v1/payouts/{id}", "Fetch a payout and its settlement status"],
  ["POST", "/v1/invoices", "Create an invoice with a payment link"],
  ["POST", "/v1/cards", "Issue a virtual card with a spend cap"],
  ["GET", "/v1/ledger", "List ledger entries, filtered by date or account"],
];

const FACTS = [
  ["100 req/s", "Default rate limit per key. Raise it from the dashboard."],
  ["24/7", "IMPS and UPI rails run every day of the year, bank holidays included."],
  ["99.99%", "Uptime target on the API, with a public status page."],
];

const Section = ({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-24 border-t border-black/[0.08] px-5 py-16 md:py-24">
    <div className="mx-auto max-w-[1200px]">
      <h2 className="mb-10 max-w-[20ch] text-3xl tracking-[-0.01em] sm:text-5xl">{title}</h2>
      {children}
    </div>
  </section>
);

export default function DevelopersPage() {
  return (
    <>
      <section className="px-5 pb-20 pt-36 md:pb-24 md:pt-48">
        <div className="mx-auto max-w-[1200px]">
          <SplitText as="h1" trigger="load" delay={0.5} className="max-w-[16ch] text-[44px] leading-[1.02] tracking-[-0.01em] sm:text-6xl lg:text-[84px]">
            Add Dunepay to your product in an afternoon
          </SplitText>
          <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-neutral-600">
            A REST API, SDKs in seven languages and a sandbox that behaves like production. Follow the four steps below, or jump straight to the reference.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <PillButton href="/contact">Get API keys</PillButton>
            <a href="#reference" className="text-[15px] font-semibold underline underline-offset-4">Jump to the reference</a>
          </div>
        </div>
      </section>

      <section id="quickstart" className="scroll-mt-24 border-t border-black/[0.08] px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="mb-12 max-w-[14ch] text-3xl tracking-[-0.01em] sm:text-5xl">Quickstart</h2>
          <ol className="space-y-16">
            {STEPS.map((s, i) => (
              <li key={s.id} id={s.id} className="grid scroll-mt-24 gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
                <div>
                  <span className="grid size-9 place-items-center rounded-full bg-neutral-950 font-display text-sm font-[350] text-white">{i + 1}</span>
                  <h3 className="mt-4 text-2xl tracking-[-0.01em]">{s.title}</h3>
                  <p className="mt-2 max-w-[40ch] text-base leading-relaxed text-neutral-600">{s.text}</p>
                </div>
                <CodeBlock tabs={s.tabs} className="self-start" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section id="sdks" title="SDKs and platform plugins">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="mb-4 text-lg tracking-[-0.01em]">Language SDKs</h3>
            <dl className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {SDKS.map(([n, p]) => (
                <div key={n} className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-medium">{n}</dt>
                  <dd className="truncate font-mono text-[13px] text-neutral-600">{p}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="mb-4 text-lg tracking-[-0.01em]">Platforms</h3>
            <dl className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {PLUGINS.map(([n, d]) => (
                <div key={n} className="py-3.5">
                  <dt className="font-medium">{n}</dt>
                  <dd className="mt-0.5 text-[15px] text-neutral-600">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-14"><Integrations /></div>
      </Section>

      <Section id="webhooks" title="Webhook events">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-y border-black/[0.08] text-left text-[15px]">
            <thead>
              <tr className="border-b border-black/[0.08] text-sm text-neutral-500"><th className="py-3 pr-6 font-medium">Event</th><th className="py-3 font-medium">Sent when</th></tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {EVENTS.map(([e, d]) => (
                <tr key={e}><td className="py-3.5 pr-6 font-mono text-[13px] text-[#27401f]">{e}</td><td className="py-3.5 text-neutral-600">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="reference" title="API reference">
        <p className="-mt-4 mb-8 text-[15px] text-neutral-600">Base URL <code className="rounded-md bg-[#eef3e2] px-2 py-0.5 font-mono text-[13px] text-[#27401f]">https://api.dunepay.example/v1</code></p>
        <ul className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
          {API.map(([m, p, d]) => (
            <li key={p} className="grid items-baseline gap-x-6 gap-y-1 py-4 sm:grid-cols-[72px_minmax(0,320px)_1fr]">
              <span className={`w-fit rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${m === "POST" ? "bg-[#27401f] text-white" : "bg-neutral-200 text-neutral-800"}`}>{m}</span>
              <code className="font-mono text-[14px]">{p}</code>
              <span className="text-[15px] text-neutral-600">{d}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-14 grid gap-8 sm:grid-cols-3">
          {FACTS.map(([k, v]) => (
            <div key={k}>
              <dt className="font-display text-4xl font-[350] tracking-[-0.01em] text-[#27401f]">{k}</dt>
              <dd className="mt-2 max-w-[30ch] text-[15px] leading-relaxed text-neutral-600">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Cta title="Need a hand with the integration?" highlight="Ask an engineer." description="Share what you are building and a developer from our team will reply with next steps." />
    </>
  );
}
