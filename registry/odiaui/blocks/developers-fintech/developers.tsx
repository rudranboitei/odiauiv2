"use client";

import { SplitText } from "@/components/motion/split-text";
import { PillButton } from "@/components/hero-fintech/pill-button";
import { CodeBlock } from "@/components/ui/code-block";
import { PAYOUT } from "@/lib/snippets";
import { Integrations } from "@/components/fintech/integrations";

const POINTS = [
  { t: "SDKs in seven languages", d: "Typed clients for Node.js, Python, PHP, Java, Go, Ruby and .NET, all generated from one spec." },
  { t: "A sandbox that matches production", d: "Test keys, simulated bank rails and signed webhooks that fire the same way live ones do." },
  { t: "Safe to retry", d: "Send an idempotency key and a dropped connection never becomes a double payout." },
];

export function Developers({
  id = "developers",
  eyebrow = "For developers",
  title = "Build payouts into your own product",
  description = "Everything in the app is available through the API. Install an SDK, create a payout, and listen for the result.",
  ctaHref = "/developers",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaHref?: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 bg-white px-5 py-20 text-neutral-950 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-sm font-medium text-[#4f7036]">{eyebrow}</p>
            <SplitText className="mt-3 max-w-[14ch] text-[40px] leading-[1.04] tracking-[-0.01em] sm:text-6xl">
              {title}
            </SplitText>
            <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-neutral-600 sm:text-lg">
              {description}
            </p>
            <ul className="mt-9 divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {POINTS.map((p) => (
                <li key={p.t} className="py-5">
                  <h3 className="text-lg tracking-[-0.01em]">{p.t}</h3>
                  <p className="mt-1.5 max-w-[48ch] text-[15px] leading-relaxed text-neutral-600">{p.d}</p>
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <PillButton href={ctaHref}>Read the docs</PillButton>
            </div>
          </div>
          <CodeBlock tabs={PAYOUT} className="self-start" />
        </div>

        <div className="mt-20 border-t border-black/[0.08] pt-12">
          <h3 className="mb-8 max-w-[24ch] text-2xl tracking-[-0.01em] sm:text-3xl">
            Works with the languages and tools you already use
          </h3>
          <Integrations />
        </div>
      </div>
    </section>
  );
}
