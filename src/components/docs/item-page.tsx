import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getItem, getSource, hrefOf, installCommand, neighbors, related } from "@/lib/registry";
import { highlight } from "@/lib/highlight";
import { demos } from "@/registry/demos";
import { JsonLd } from "@/components/site/json-ld";
import { absoluteUrl, site } from "@/lib/config";
import { Section, Eyebrow } from "@/components/layout/section";
import { DocsSidebar } from "@/components/docs/sidebar";
import { PreviewFrame } from "@/components/docs/preview-frame";
import { PreviewMedia } from "@/components/docs/preview-media";
import { InstallTabs } from "@/components/docs/install-tabs";
import { CodeView } from "@/components/docs/code-view";
import { Badge } from "@/components/site-ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/site-ui/accordion";

export function itemMetadata(slug: string): Metadata {
  const item = getItem(slug);
  if (!item) return {};
  const noun = item.kind === "block" ? "block" : "component";
  const title = `${item.title} ${noun} for React and Base UI`;
  const description = `${item.description} Copy the source or install ${item.title} with one shadcn CLI command. Built on Base UI, styled with Tailwind CSS.`;
  const url = hrefOf(item);
  return {
    title,
    description,
    alternates: { canonical: url },
    keywords: [item.title, `${item.title} React`, `${item.title} Base UI`, `${item.title} shadcn`, ...(item.tags ?? [])],
    openGraph: { type: "article", url, title: `${item.title} | ${site.name}`, description, siteName: site.name },
    twitter: { card: "summary_large_image", title: `${item.title} | ${site.name}`, description },
  };
}

const PMS = ["bun", "pnpm", "npm", "yarn"] as const;
const addVerb = { bun: "bun add", pnpm: "pnpm add", npm: "npm install", yarn: "yarn add" };

export async function ItemPage({ slug }: { slug: string }) {
  const item = getItem(slug);
  if (!item) notFound();
  const isBlock = item.kind === "block";
  const dir = isBlock ? "blocks" : "ui";
  const base = hrefOf(item);
  const noun = isBlock ? "Blocks" : "Components";

  const source = getSource("ui", slug);
  const demoSource = getSource("examples", slug);
  const Demo = item.preview ? null : (await demos[slug]()).default;
  const defaultExport = source.match(/export\s+default\s+function\s+([A-Za-z0-9_]+)/)?.[1];
  const usageCode = defaultExport
    ? `import ${defaultExport} from "@/components/${dir}/${slug}";`
    : `import { ${[...source.matchAll(/export \{([^}]+)\}/g)].flatMap((m) => m[1].split(",")).map((s) => s.replace("type ", "").trim()).filter(Boolean).slice(0, 4).join(", ")} } from "@/components/${dir}/${slug}";`;
  const [sourceHtml, demoHtml, usageHtml] = await Promise.all([
    highlight(source),
    highlight(demoSource),
    highlight(usageCode),
  ]);

  const npmDeps = [...new Set([...source.matchAll(/from\s+["']([^"'@.][^"']*|@[^"'/]+\/[^"']+)["']/g)].map((m) => m[1]).filter((s) => !["react", "next"].includes(s) && !s.startsWith("@/")))];
  const deps = npmDeps.length ? Object.fromEntries(PMS.map((p) => [p, `${addVerb[p]} ${npmDeps.join(" ")}`])) as Record<(typeof PMS)[number], string> : null;
  const commands = Object.fromEntries(PMS.map((p) => [p, installCommand(slug, p)])) as Record<(typeof PMS)[number], string>;

  const { prev, next } = neighbors(slug);
  const rel = related(item);

  const faq = [
    [`How do I install ${item.title}?`, `Run the CLI command above. Registry dependencies are installed with it, and the source is copied into components/${dir}.`],
    [`Is ${item.title} built on Base UI?`, "Yes. Interactive parts use Base UI primitives, so keyboard and screen reader behavior come from the library."],
    ["Can I change the styles?", "The file is yours after install. Edit the Tailwind classes or the design tokens in globals.css."],
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: noun, item: absoluteUrl(isBlock ? "/blocks" : "/ui") },
        { "@type": "ListItem", position: 3, name: item.title, item: absoluteUrl(base) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: `${item.title} component`,
      description: item.description,
      datePublished: item.added,
      dateModified: item.added,
      url: absoluteUrl(base),
      about: { "@type": "SoftwareSourceCode", name: item.title, programmingLanguage: "TypeScript", codeRepository: absoluteUrl(`/r/${slug}.json`), runtimePlatform: "React" },
      publisher: { "@type": "Organization", name: site.name, url: site.origin },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-[1400px] lg:grid-cols-[260px_minmax(0,1fr)_200px]">
      <JsonLd data={jsonLd} />
      <DocsSidebar current={slug} />

      <article className="min-w-0 border-x-0 lg:border-x-0">
        <div className="px-6 pt-10 pb-8 sm:px-10">
          <div className="flex items-center justify-between">
            <Eyebrow>{noun} / {item.title}</Eyebrow>
            <div className="flex gap-1">
              {prev ? <a aria-label={`Previous: ${prev.title}`} href={hrefOf(prev)} className="rounded-full p-1.5 hover:bg-muted"><ChevronLeft className="size-4" /></a> : null}
              {next ? <a aria-label={`Next: ${next.title}`} href={hrefOf(next)} className="rounded-full p-1.5 hover:bg-muted"><ChevronRight className="size-4" /></a> : null}
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{item.title}</h1>
          </div>
          <p className="mt-3 max-w-xl text-lg text-muted-foreground">{item.description}</p>
        </div>

        <Section id="preview" className="grid gap-6 px-6 py-8 sm:px-10">
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex gap-4 text-sm"><span className="border-b-2 border-foreground pb-3 -mb-[13px] font-medium">React</span>{["Vue", "Svelte", "Solid"].map((f) => <span key={f} className="text-muted-foreground/50" title="Coming soon">{f}</span>)}</div>
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">Base UI</span>
          </div>
          <PreviewFrame name={slug} code={<CodeView html={demoHtml} code={demoSource} title={`${slug}-demo.tsx`} />}>
            {item.preview ? <PreviewMedia light={item.preview.light} dark={item.preview.dark} alt={`${item.title} preview`} /> : Demo ? <Demo /> : null}
          </PreviewFrame>
        </Section>

        <Section id="installation" className="grid gap-5 px-6 py-8 sm:px-10">
          <h2 className="text-2xl font-semibold tracking-tight">Installation</h2>
          <InstallTabs commands={commands} deps={deps} manual={<CodeView html={sourceHtml} code={source} title={`components/${dir}/${slug}.tsx`} />} />
          <h3 className="mt-4 text-lg font-semibold tracking-tight">Usage</h3>
          <CodeView html={usageHtml} code={usageCode} />
        </Section>

        <Section id="faq" className="px-6 py-8 sm:px-10">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-2 mb-4 text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
          <Accordion>
            {faq.map(([q, a], i) => (
              <AccordionItem key={q} value={String(i)}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>
            ))}
          </Accordion>
        </Section>

        <Section className="grid grid-cols-1 sm:grid-cols-3 sm:divide-x">
          {[["Category", item.category], ["Added", new Date(item.added).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })], ["Source", "Base UI"]].map(([k, v]) => (
            <div key={k} className="px-6 py-5 sm:px-10"><Eyebrow>{k}</Eyebrow><p className="mt-2 font-medium">{v}</p></div>
          ))}
        </Section>
        {item.tags?.length ? (
          <Section className="flex flex-wrap items-center gap-2 px-6 py-4 sm:px-10">
            <Eyebrow className="mr-3">Tags</Eyebrow>{item.tags.map((t) => <Badge key={t} variant="mono">#{t}</Badge>)}
          </Section>
        ) : null}

        {rel.length > 0 && (
          <Section id="related" last className="px-6 py-8 sm:px-10">
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">Related</h2>
            <div className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
              {rel.map((r) => (
                <a key={r.name} href={hrefOf(r)} className="bg-background p-4 transition-colors hover:bg-muted/60"><p className="font-medium">{r.title}</p><p className="mt-1 text-sm text-muted-foreground">{r.description}</p></a>
              ))}
            </div>
          </Section>
        )}
      </article>

      <aside className="sticky top-14 hidden h-fit py-10 pl-6 xl:block lg:hidden">
        <Eyebrow>On this page</Eyebrow>
        <ul className="mt-4 grid gap-2.5 border-l text-sm">
          {[["Preview", "#preview"], ["Installation", "#installation"], ["FAQ", "#faq"], ["Related", "#related"]].map(([l, h]) => (
            <li key={h}><a href={h} className="-ml-px block border-l-2 border-transparent pl-4 text-muted-foreground hover:border-foreground hover:text-foreground">{l}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
