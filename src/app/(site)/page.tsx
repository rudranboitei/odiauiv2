import { ArrowRight, Check } from "lucide-react";
import { Section, Eyebrow } from "@/components/layout/section";
import { AsciiField } from "@/components/layout/ascii-field";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/site-ui/accordion";
import { SiteFooter } from "@/components/site/site-footer";
import { InstallHero } from "@/components/site/install-hero";
import { items, categories } from "@/lib/registry";
import { JsonLd } from "@/components/site/json-ld";

const features = ["Built on Base UI primitives", "Accessible by default", "One command per item", "Source code you own and edit", "Registry dependencies resolved for you", "Light and dark, RTL safe"];
const faqs = [
  ["How is odiaui different from a normal component library?", "There is no package to depend on. The CLI copies the source into your project, so you can read it, change it and keep it."],
  ["Why Base UI and not Radix?", "Base UI is the unstyled primitive layer that shadcn/ui now supports as a base. Interactive parts here use it, with the render prop for composition."],
  ["How do I install an item?", "Run bunx --bun shadcn@latest add https://odiaui.xyz/r/<name>.json from a project that has shadcn initialised."],
  ["Is everything free?", "Yes. A PRO badge exists in the design for later, but nothing is gated today."],
];

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <Section joints={false} className="relative overflow-hidden px-6 pt-24 pb-28 text-center">
        <AsciiField word="ODIAUI" />
        <div className="relative">
          <Eyebrow>Registry · Base UI · Next.js 16</Eyebrow>
          <h1 className="mx-auto mt-5 max-w-4xl text-5xl leading-[0.98] font-semibold tracking-[-0.045em] sm:text-7xl lg:text-[88px]">Pick it. Install it. Own it.</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">{items.filter((i) => i.kind === "component").length} hard-to-build interactions, forms, AI, developer and e-commerce components. Copy them into your shadcn project with a single command.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="/ui" className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground">Browse components <ArrowRight className="size-4" /></a>
            <a href="/blocks" className="inline-flex h-11 items-center rounded-full border bg-background px-6 text-sm font-medium hover:bg-muted">Blocks</a>
          </div>
          <InstallHero />
        </div>
      </Section>

      <Section>
        <div className="flex items-center justify-between px-6 py-5 sm:px-10"><h2 className="text-xl font-semibold tracking-tight">Why odiaui</h2><Eyebrow>{features.length} features</Eyebrow></div>
        <div className="grid border-t sm:grid-cols-2 lg:grid-cols-3 [&>*]:border-b [&>*]:sm:border-r [&>*:nth-child(2n)]:sm:border-r-0 [&>*:nth-child(2n)]:lg:border-r [&>*:nth-child(3n)]:lg:border-r-0 [&>*:nth-last-child(-n+3)]:lg:border-b-0">
          {features.map((f) => <div key={f} className="flex items-center gap-3 px-6 py-4 text-sm font-medium sm:px-10"><Check className="size-4 shrink-0" />{f}</div>)}
        </div>
      </Section>

      <Section>
        <div className="px-6 py-8 sm:px-10"><Eyebrow>Catalog</Eyebrow><h2 className="mt-2 text-3xl font-semibold tracking-tight">Everything in one place</h2></div>
        <div className="grid border-t sm:grid-cols-2 lg:grid-cols-4 [&>*]:border-b [&>*]:lg:border-r [&>*:nth-child(4n)]:lg:border-r-0">
          {categories.map((c) => {
            const n = items.filter((i) => i.category === c).length;
            return (
              <a key={c} href={`/ui#${c.toLowerCase().replace(/\s+/g, "-")}`} className="px-6 py-6 transition-colors hover:bg-muted/50">
                <p className="font-medium">{c}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{n} items</p>
              </a>
            );
          })}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-[260px_1fr]">
          <div className="border-b px-6 py-8 sm:px-10 lg:border-r lg:border-b-0"><Eyebrow>FAQ</Eyebrow><h2 className="mt-2 text-3xl font-semibold tracking-tight">Questions</h2></div>
          <div className="px-6 py-4 sm:px-10">
            <Accordion>
              {faqs.map(([q, a], i) => (
                <AccordionItem key={q} value={String(i)}><AccordionTrigger><span className="mr-4 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span><span className="flex-1">{q}</span></AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Section>

      <Section className="relative overflow-hidden px-6 py-24 text-center">
        <AsciiField word="SHIP" />
        <div className="relative">
          <h2 className="mx-auto max-w-xl text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">Found your stack? Ship it.</h2>
          <a href="/ui" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground">Get started <ArrowRight className="size-4" /></a>
        </div>
      </Section>
      <SiteFooter />
    </>
  );
}
