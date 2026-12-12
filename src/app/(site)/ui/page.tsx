import type { Metadata } from "next";
import { categories, hrefOf, items } from "@/lib/registry";

const comps = items.filter((i) => i.kind === "component");
import { Section, Eyebrow } from "@/components/layout/section";
import { AsciiField } from "@/components/layout/ascii-field";

export const metadata: Metadata = {
  title: "React components built on Base UI",
  description: "Browse accessible React components built on Base UI and Tailwind CSS v4. Preview each one, copy the source, or install it with a single shadcn CLI command.",
  alternates: { canonical: "/ui" },
  openGraph: { url: "/ui", title: "React components built on Base UI | odiaui", type: "website" },
};

export default function UIPage() {
  return (
    <>
      <Section joints={false} className="relative overflow-hidden px-6 py-20 text-center">
        <AsciiField word="UI" className="opacity-70" />
        <div className="relative">
          <Eyebrow>Components</Eyebrow>
          <h1 className="mx-auto mt-4 max-w-3xl text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">The components that take days to build.</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">{comps.length} polished foundation, chat, interactive, form, AI, developer and e-commerce components. Free, and installable with one command.</p>
        </div>
      </Section>

      {categories.map((c) => {
        const list = comps.filter((i) => i.category === c);
        if (!list.length) return null;
        return (
          <Section key={c} id={c.toLowerCase().replace(/\s+/g, "-")}>
            <div className="flex items-center justify-between px-6 py-5 sm:px-10">
              <h2 className="text-xl font-semibold tracking-tight">{c}</h2>
              <Eyebrow>{list.length} {list.length === 1 ? "item" : "items"}</Eyebrow>
            </div>
            <div className="grid border-t sm:grid-cols-2 lg:grid-cols-3 [&>*]:border-b [&>*]:sm:border-r [&>*:nth-child(2n)]:sm:border-r-0 [&>*:nth-child(2n)]:lg:border-r [&>*:nth-child(3n)]:lg:border-r-0">
              {list.map((i) => (
                <a key={i.name} href={hrefOf(i)} className="group px-6 py-5 transition-colors hover:bg-muted/50 sm:px-10">
                  <p className="flex items-center gap-2 font-medium">{i.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{i.description}</p>
                </a>
              ))}
            </div>
          </Section>
        );
      })}
      <Section last className="h-0" />
    </>
  );
}
