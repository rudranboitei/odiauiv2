"use client";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ReactLenis } from "lenis/react";
import { Btn, Frame, Iso, Joint, Label, Reveal } from "./ui";

export type AxonAgentsTemplateProps = {
  /**
   * Full template chrome: Lenis smooth scroll with anchor handling.
   * Set false for embedded previews.
   */
  interactive?: boolean;
  className?: string;
};

const nav = ["Features", "Product", "Safety", "Pricing", "FAQ"];
const features = [
  { title: "Persistent Memory", tag: "Memory", desc: "Gives every agent a durable memory, so context carries across tasks, sessions, and teammates.", file: "memory.ts", code: 'const agent = axon.agent({\n  memory: "durable",\n});' },
  { title: "Tool-Based Reasoning", tag: "Reasoning", desc: "Agents plan, call your tools, and check their own results before they hand work back.", file: "agent.ts", code: 'agent.use(billing.refund);\nawait agent.run("triage inbox");' },
  { title: "Multi-Agent Consensus", tag: "Consensus", desc: "Specialist agents review each other's output, so nothing ships on a single model's say-so.", file: "consensus.ts", code: 'axon.consensus({\n  reviewers: 5,\n  quorum: 3,\n});' },
];
const splits = [
  ["Routing", "Intelligent routing", "Send each task to the best-fit agent and model, with instant context transfer and no prompt rewrites."],
  ["Safety", "Safety built into every run", "Behavior is anchored in tested policies, scoped permissions, and complete audit trails at every layer."],
  ["Developer API", "REST and WebSocket APIs", "Comprehensive SDKs for your stack. Start with npm install @axon/sdk."],
];
const plans = [
  { name: "Hobby", index: "01", price: "$0", cadence: "/ month", lit: [0], blurb: "For solo builders prototyping their first agents.", features: ["1 active agent", "1,000 runs / month", "7-day trace history", "Community support"], cta: "Start free", featured: false },
  { name: "Team", index: "02", price: "$49", cadence: "/ month", lit: [0, 1, 2], blurb: "For teams putting agents to work in production.", features: ["Unlimited agents", "50,000 runs / month", "Approval gates & audit logs", "Shared eval sets", "Priority support"], cta: "Deploy agents", featured: true },
  { name: "Enterprise", index: "03", price: "Custom", cadence: "", lit: [0, 1, 2, 3], blurb: "For organizations with advanced security and scale needs.", features: ["Unlimited runs", "SSO / SAML & SCIM", "Dedicated VPC deployment", "Custom policies & SLAs", "Dedicated onboarding"], cta: "Talk to sales", featured: false },
];
type Tweet = { name: string; handle: string; initials: string; verified?: boolean; tag: string; text: string };
const tweets: Tweet[] = [
  { name: "Priya Nair", handle: "priyanair", initials: "PN", verified: true, tag: "Traces", text: "Axon gave our support agents dependable handoffs and clear traces. Debugging a failed run went from hours to minutes." },
  { name: "Daniel Okafor", handle: "danokafor", initials: "DO", verified: true, tag: "Routing", text: "Swapping models without rewriting prompts changed how we ship. The routing layer in @axon picks the right agent for every task." },
  { name: "Sofia Alvarez", handle: "sofia_alvz", initials: "SA", tag: "Approvals", text: "Approval gates let our ops team trust automation with real workflows, and the audit log kept compliance comfortable." },
  { name: "Marcus Chen", handle: "marcusbuilds", initials: "MC", verified: true, tag: "Evals", text: "Shipped a billing triage agent in a weekend with @axon. Tool calls, retries, and evals were already wired in. Wild." },
  { name: "Aisha Patel", handle: "aisha_dev", initials: "AP", tag: "Consensus", text: "The consensus API is underrated. Three agents draft, one checks, and nothing ships on a single model's say-so." },
  { name: "Tom Becker", handle: "tombecker", initials: "TB", verified: true, tag: "Scale", text: "We moved 40k tickets a month onto Axon agents. Auto-resolution is up 18% and p95 latency is under two seconds. #agents" },
  { name: "Lena Fischer", handle: "lenafischer", initials: "LF", tag: "Traces", text: "Finally, agent traces that read like a story: prompt, tool call, handoff, decision. No more log archaeology." },
  { name: "Jordan Lee", handle: "jordanlee_ml", initials: "JL", tag: "Cost", text: "Cut our LLM spend 31% by routing simple tasks to smaller models through @axon. Same prompts, better answers." },
  { name: "Ravi Shah", handle: "ravi_ops", initials: "RS", tag: "Approvals", text: "Human-in-the-loop isn't an afterthought in @axon. You pick exactly which actions wait in the approval queue." },
  { name: "Emma Wilson", handle: "emma_w", initials: "EW", verified: true, tag: "Limits", text: "Set spend and concurrency limits per agent in five minutes. Our finance team actually smiled. #costcontrol" },
  { name: "Noah Kim", handle: "noahkim", initials: "NK", tag: "SDK", text: "The TypeScript SDK is a joy. npm install @axon/sdk and we had a working agent in under an hour." },
  { name: "Carla Mendes", handle: "carlamendes", initials: "CM", verified: true, tag: "Reliability", text: "Migrated from our homegrown orchestrator last month. Zero downtime, full audit trail, and a much happier on-call rotation." },
];
const marqueeRows = [
  { items: tweets.slice(0, 6), offset: 0, className: "marquee-left", duration: "58s" },
  { items: tweets.slice(6, 12), offset: 6, className: "marquee-right", duration: "78s" },
];
const faqs = [
  ["Do agents act without human approval?", "Only inside the limits you set. You choose which actions run on their own and which wait in an approval queue."],
  ["How does Axon verify agent output?", "Each output is scored against your eval sets and policies. Failed checks can retry, reroute, or stop for review."],
  ["How does Axon handle traffic spikes?", "Tasks enter a queue and workers scale with demand. You can set concurrency and spend limits per agent."],
  ["Can I audit an agent run?", "Yes. Every run keeps a full trace of prompts, tool calls, handoffs, costs, and decisions."],
];
const footer = [["●", "Platform", "Features", "Use cases", "Pricing"], ["▲", "Company", "Roadmap", "Community", "Blog"], ["●", "Resources", "Docs", "Security", "Changelog"], ["▲", "Social", "Twitter", "Discord", "GitHub"]];
const wrap = "mx-auto max-w-5xl px-6";

const highlight = (text: string) =>
  text.split(/(@\w+|#\w+)/g).map((part, i) => (/^[@#]/.test(part) ? <span key={i} className="text-blue-400">{part}</span> : part));

const highlightCode = (line: string) =>
  line.split(/("[^"]*")/g).map((part, i) => (/^"/.test(part) ? <span key={i} className="text-blue-300">{part}</span> : part));

const XLogo = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0 text-neutral-500" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
  </svg>
);

const Verified = () => (
  <svg viewBox="0 0 22 22" aria-label="Verified" className="size-4 shrink-0 text-blue-400">
    <circle cx="11" cy="11" r="10" fill="currentColor" />
    <path d="M6.4 11.3l2.9 2.9 6.3-6.6" fill="none" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function TweetCard({ tweet: t, index }: { tweet: Tweet; index: string }) {
  return (
    <article className="group relative flex min-h-[196px] w-[320px] shrink-0 flex-col rounded-2xl border border-white/10 bg-neutral-900 p-5 transition-colors duration-300 hover:border-blue-500/40 sm:w-[356px]">
      <span aria-hidden className="draft-hatch pointer-events-none absolute inset-x-5 top-0 h-1.5 text-blue-500/45 transition-colors group-hover:text-blue-400/70" />
      <div className="flex items-start gap-3">
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl border font-mono text-[11px] tracking-wider ${t.verified ? "border-blue-500/30 bg-blue-600/10 text-blue-300" : "border-white/10 bg-neutral-950 text-neutral-300"}`}>{t.initials}</span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <p className="truncate text-sm leading-5 font-semibold text-white">{t.name}</p>
            {t.verified && <Verified />}
          </div>
          <p className="truncate font-mono text-[11px] leading-5 text-neutral-500">@{t.handle}</p>
        </div>
        <XLogo />
      </div>
      <p className="mt-4 flex-1 text-[13px] leading-6 text-neutral-300">{highlight(t.text)}</p>
      <div className="mt-4 flex items-center justify-between border-t border-dotted border-white/15 pt-3 font-mono text-[10px] tracking-[0.16em] text-neutral-500 uppercase">
        <span className="flex items-center gap-1.5"><span className="text-blue-400">+</span>{t.tag}</span>
        <span className="text-neutral-600">Post {index}</span>
      </div>
    </article>
  );
}

export function AxonAgentsTemplate({
  interactive = true,
  className = "",
}: AxonAgentsTemplateProps = {}) {
  const [f, setF] = useState(0);
  const [q, setQ] = useState<number | null>(0);
  const content = (
    <div className={`axon-surface min-h-dvh bg-neutral-950 font-sans text-neutral-100 antialiased selection:bg-blue-500/30 selection:text-white ${className}`}>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950/85 backdrop-blur">
        <div className={`${wrap} relative flex h-16 items-center justify-between`}>
          <a href="#" className="text-sm font-semibold text-white">Axon</a>
          <nav className="hidden gap-7 text-[13px] text-neutral-400 sm:flex">{nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="transition hover:text-white">{n}</a>)}</nav>
          <Btn>Deploy agents</Btn>
          <Joint className="left-4 top-full sm:left-0" />
          <Joint className="left-[calc(100%-1rem)] top-full sm:left-full" />
        </div>
      </header>
      <main>
        <Frame bodyClassName="pt-16 pb-24">
          <Reveal>
            <p className="mb-4 text-sm text-neutral-400">The operating system for autonomous AI agents</p>
            <h1 className="max-w-3xl text-3xl leading-snug font-medium tracking-tight sm:text-[40px] sm:leading-[1.25]">Deploy agents that plan, act, and verify their own work, with transparent traces, scoped permissions, and humans in the loop when it matters.</h1>
            <div className="mt-8 flex gap-3"><Btn>Deploy agents</Btn><Btn blue href="#features">Read docs ›</Btn></div>
          </Reveal>
        </Frame>

        <Frame id="features" seam className="scroll-mt-20" bodyClassName="pb-28">
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-neutral-300">Platform overview</span>
          <div className="mt-4 flex flex-col items-start justify-between gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
            <h2 className="max-w-lg text-4xl leading-[1.15] font-medium tracking-tight">The foundation of autonomous work.</h2>
            <Btn blue>Explore Axon ›</Btn>
          </div>
          <div className="relative mt-8 grid border-y border-white/10 md:grid-cols-2">
            <div className="flex flex-col">
              {features.map((feat, i) => (
                <button key={feat.title} onClick={() => setF(i)} aria-expanded={f === i} className={`group relative flex-1 cursor-pointer border-b border-white/10 p-5 text-left transition last:border-b-0 sm:p-6 ${f === i ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"}`}>
                  <span aria-hidden className={`absolute inset-y-0 left-0 w-px transition ${f === i ? "bg-blue-500" : "bg-transparent"}`} />
                  <span className="flex items-center justify-between gap-4">
                    <span className="flex items-baseline gap-3">
                      <span className={`font-mono text-[11px] tracking-wider ${f === i ? "text-blue-400" : "text-neutral-600"}`}>0{i + 1}</span>
                      <span className={`text-[15px] font-medium transition ${f === i ? "text-white" : "text-neutral-400 group-hover:text-neutral-200"}`}>{feat.title}</span>
                    </span>
                    <span className={`font-mono text-sm leading-none transition ${f === i ? "text-blue-400" : "text-neutral-600 group-hover:text-neutral-400"}`}>{f === i ? "−" : "+"}</span>
                  </span>
                  <AnimatePresence initial={false}>{f === i && (
                    <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="block overflow-hidden text-[13px] leading-6 font-normal text-neutral-400">
                      <span className="block pt-2.5 pl-7">{feat.desc}</span>
                    </motion.span>
                  )}</AnimatePresence>
                </button>
              ))}
            </div>
            <div className="flex min-h-[280px] flex-col border-t border-white/10 bg-neutral-900 md:border-t-0 md:border-l">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <span className="flex items-center gap-2 font-mono text-[11px] text-neutral-300">
                  <span className="size-1.5 rounded-full bg-blue-500" />
                  {features[f].file}
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-neutral-600 uppercase">Axon SDK</span>
              </div>
              <div className="flex flex-1 items-center px-5 py-6 sm:px-7">
                <motion.pre key={f} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="w-full overflow-x-auto font-mono text-xs leading-7 text-neutral-200">
                  {features[f].code.split("\n").map((line, i) => (
                    <span key={i} className="flex gap-4">
                      <span className="w-4 shrink-0 text-right text-neutral-600 select-none">{i + 1}</span>
                      <span>{highlightCode(line)}</span>
                    </span>
                  ))}
                </motion.pre>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 font-mono text-[10px] tracking-[0.16em] text-neutral-500 uppercase">
                <span className="flex items-center gap-1.5"><span className="text-blue-400">+</span>{features[f].tag}</span>
                <span>0{f + 1} / 03</span>
              </div>
            </div>
            <Joint className="left-1/2 top-0 hidden md:block" />
            <Joint className="left-1/2 top-full hidden md:block" />
          </div>
        </Frame>

        <Frame id="product" seam className="scroll-mt-16 bg-black text-white" bodyClassName="py-20">
          <h2 className="border-b border-white/10 pb-4 text-[13px] font-medium text-white">Mission control</h2>
          <div className="relative mt-8 grid border-y border-white/10 md:grid-cols-3">
            <Reveal className="flex flex-col p-6 sm:p-7">
              <p className="font-mono text-[11px] tracking-wider text-neutral-500">01 / FLEET</p>
              <p className="mt-5 text-6xl leading-none font-normal tracking-tight sm:text-7xl">128</p>
              <p className="mt-3 text-sm text-neutral-400">Active agents</p>
              <div className="mt-auto pt-8"><Btn href="#access" className="w-full justify-center">Open mission control</Btn></div>
            </Reveal>
            <Reveal className="flex flex-col divide-y divide-white/10 border-t border-white/10 md:border-t-0 md:border-l">
              <div className="flex flex-1 flex-col justify-center p-6 sm:p-7">
                <p className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-neutral-500"><span className="text-blue-400">+</span> TASKS TODAY</p>
                <p className="mt-3 text-4xl leading-none font-normal tracking-tight">48.2k</p>
              </div>
              <div className="flex flex-1 flex-col justify-center p-6 sm:p-7">
                <p className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-neutral-500"><span className="text-blue-400">+</span> AUTO-RESOLVED</p>
                <p className="mt-3 text-4xl leading-none font-normal tracking-tight">91%</p>
                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.span initial={{ width: 0 }} whileInView={{ width: "91%" }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="block h-full rounded-full bg-blue-500" />
                </div>
              </div>
            </Reveal>
            <Reveal className="flex flex-col border-t border-white/10 bg-neutral-900/50 md:border-t-0 md:border-l">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[10px] tracking-[0.16em] text-neutral-500 uppercase">
                <span>Fig. 01</span><span>Agent mesh</span>
              </div>
              <div className="flex flex-1 items-center justify-center p-4 sm:p-5"><Iso dark lit={2} /></div>
              <div className="flex items-center gap-5 border-t border-white/10 px-5 py-3 font-mono text-[10px] tracking-[0.16em] text-neutral-500 uppercase">
                <span className="flex items-center gap-1.5"><span className="size-2 bg-blue-500" />Active</span>
                <span className="flex items-center gap-1.5"><span className="size-2 border border-neutral-400 bg-neutral-900" />Idle</span>
              </div>
            </Reveal>
            <Joint className="left-1/3 top-0 hidden md:block" />
            <Joint className="left-2/3 top-0 hidden md:block" />
            <Joint className="left-1/3 top-full hidden md:block" />
            <Joint className="left-2/3 top-full hidden md:block" />
          </div>
        </Frame>

        <Frame id="safety" seam className="scroll-mt-16 bg-neutral-900" innerClassName="">
          {splits.map(([tag, title, text], i) => (
            <div key={tag} className={`mx-auto grid max-w-5xl md:grid-cols-2 ${i > 0 ? "border-t border-white/10" : ""}`}>
              <Reveal className={`self-center p-10 ${i % 2 ? "md:order-2" : ""}`}>
                <p className="text-xs font-medium">◆ {tag}</p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-400">{text}</p>
                <a href="#access" className="mt-5 inline-block text-[13px] text-blue-400 hover:text-blue-300 hover:underline">Learn more ▸</a>
              </Reveal>
              <div className={`grid place-items-center p-10 ${i % 2 ? "md:border-r" : "md:border-l"} border-white/10`}><Iso dark lit={i + 1} /></div>
            </div>
          ))}
        </Frame>

        <Frame id="pricing" seam className="scroll-mt-20" bodyClassName="py-24">
          <Label>Pricing</Label>
          <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="max-w-lg text-4xl leading-[1.15] font-medium tracking-tight">Plans that scale with your agents.</h2>
            <p className="max-w-xs text-[13px] leading-6 text-neutral-400">Start free, upgrade when you ship. Every plan includes traces, policies, and human approvals.</p>
          </div>
          <div className="relative mt-12">
            <div className="grid border-y border-white/10 md:grid-cols-3">
              {plans.map((p, i) => (
                <Reveal key={p.name} className={`relative flex flex-col p-6 sm:p-7 ${i > 0 ? "border-t border-white/10 md:border-t-0 md:border-l" : ""} ${p.featured ? "bg-blue-600/[0.06]" : ""}`}>
                  {p.featured && <span aria-hidden className="draft-hatch absolute inset-x-0 top-0 h-2.5 text-blue-500/50" />}
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] tracking-wider text-neutral-500">PLAN {p.index}</p>
                    {p.featured && <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-medium text-white">Most popular</span>}
                  </div>
                  <h3 className="mt-4 text-2xl font-medium tracking-tight text-white">{p.name}</h3>
                  <p className="mt-2 min-h-12 text-[13px] leading-6 text-neutral-400">{p.blurb}</p>
                  <div className="mt-2 flex justify-center">
                    <div className="w-full max-w-[220px]"><Iso dark lit={p.lit} /></div>
                  </div>
                  <div className="mt-2 flex items-end gap-2 border-t border-white/10 pt-5">
                    <p className="text-5xl leading-none font-medium tracking-tight text-white">{p.price}</p>
                    {p.cadence && <p className="pb-1 text-[13px] text-neutral-500">{p.cadence}</p>}
                  </div>
                  <ul className="mt-6 flex-1 text-[13px] text-neutral-300">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 border-b border-white/[0.06] py-2.5 last:border-b-0"><span className="font-mono text-blue-400">+</span>{f}</li>
                    ))}
                  </ul>
                  <Btn blue={p.featured} href="#access" className="mt-7 w-full justify-center">{p.cta}</Btn>
                </Reveal>
              ))}
            </div>
            <Joint className="left-1/3 top-0 hidden md:block" />
            <Joint className="left-2/3 top-0 hidden md:block" />
            <Joint className="left-1/3 top-full hidden md:block" />
            <Joint className="left-2/3 top-full hidden md:block" />
          </div>
        </Frame>

        <Frame seam bodyClassName="py-24" innerClassName="">
          <div className="mx-auto max-w-5xl px-6">
            <Label>Testimonials</Label>
            <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="max-w-lg text-4xl leading-[1.15] font-medium tracking-tight">What builders are posting.</h2>
              <p className="max-w-xs text-[13px] leading-6 text-neutral-400">Real posts from teams shipping with Axon on X.</p>
            </div>
          </div>
          <div className="mx-auto mt-8 w-[calc(100%-2rem)] max-w-5xl space-y-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            {marqueeRows.map((row) => (
              <div key={row.duration} className="marquee-row flex overflow-hidden">
                <div className={`flex w-max ${row.className}`} style={{ animationDuration: row.duration }}>
                  {[0, 1].map((copy) => (
                    <div key={copy} aria-hidden={copy === 1} className="flex gap-4 pr-4">
                      {row.items.map((t, i) => <TweetCard key={`${copy}-${t.handle}`} tweet={t} index={String(row.offset + i + 1).padStart(2, "0")} />)}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Frame>

        <Frame id="faq" seam className="scroll-mt-20" bodyClassName="pb-24">
          <Label>Questions</Label>
          {faqs.map(([t, a], i) => (
            <div key={t} className="border-b border-white/10">
              <button onClick={() => setQ(q === i ? null : i)} aria-expanded={q === i} className="flex w-full cursor-pointer justify-between py-5 text-left text-[15px] transition hover:text-white">{t}<motion.span animate={{ rotate: q === i ? 45 : 0 }}>+</motion.span></button>
              <AnimatePresence initial={false}>{q === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden text-sm text-neutral-400"><span className="block max-w-xl pb-5 leading-6">{a}</span></motion.p>}</AnimatePresence>
            </div>
          ))}
        </Frame>

        <Frame id="access" seam bodyClassName="pb-24">
          <Label>Get access</Label>
          <p className="mt-8 mb-6 max-w-md text-xl leading-8 text-neutral-200">Build and run autonomous agent teams with the reliability and security your company needs.</p>
          <Btn href="#">Get access</Btn>
        </Frame>
      </main>
      <Frame as="footer" seam className="bg-neutral-950 text-white" bodyClassName="pt-14 pb-8" innerClassName="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">{footer.map(([icon, head, ...links]) => (
          <div key={head} className="border-t-[1.5px] border-neutral-200 pt-3 text-xs">
            <p className="mb-5 font-semibold uppercase">{icon} {head}</p>
            {links.map((l) => <a key={l} href={l === "Pricing" ? "#pricing" : l === "Features" ? "#features" : "#"} className="block py-1.5 text-neutral-400 transition hover:text-white">{l}</a>)}
          </div>
        ))}</div>
        <motion.p initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="mt-10 bg-linear-to-b from-blue-300 via-blue-500 to-blue-700 bg-clip-text text-center text-[29vw] leading-none font-bold tracking-[-0.05em] text-transparent lg:text-[310px]">Axon.</motion.p>
        <div className="mt-6 flex justify-between text-[11px] text-neutral-400"><a href="#" className="transition hover:text-white">Privacy policy</a><span>© 2026 Axon Agents Inc.</span></div>
      </Frame>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      {interactive ? (
        <ReactLenis root options={{ anchors: true }}>
          {content}
        </ReactLenis>
      ) : (
        content
      )}
    </MotionConfig>
  );
}

export default AxonAgentsTemplate;
