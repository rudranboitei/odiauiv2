import Link from "next/link";
import { blockItems, componentItems, items, templateItems, type Item } from "@/lib/registry";
import { AUTHOR_NAME, AUTHOR_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { Card } from "@/components/site/card";
import { Code } from "@/components/site/code";
import { BlocksIcon, CategoryIcon, ComponentIcon, TemplatesIcon } from "@/components/site/icons";
import { Preview } from "@/components/site/preview";
import { Tabs } from "@/components/site/tabs";

export const metadata = createMetadata({ path: "/" });

const FEATURED_SLUGS = [
  "inky-chat",
  "invoice-printer",
  "hold-to-delete",
  "segment-dock",
  "splitly-hero",
] as const;

export default function Home() {
  const featured = FEATURED_SLUGS.map((slug) => items.find((item) => item.slug === slug)).filter(
    (item): item is Item => Boolean(item),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon-512.png`,
          width: 512,
          height: 512,
        },
        founder: { "@id": `${SITE_URL}/#author` },
        sameAs: ["https://github.com/rudranboitei", "https://x.com/rudranboitei"],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#author`,
        name: AUTHOR_NAME,
        url: AUTHOR_URL,
        sameAs: ["https://github.com/rudranboitei", "https://x.com/rudranboitei"],
      },
      {
        "@type": "ItemList",
        name: "Featured odiaui components & blocks",
        numberOfItems: featured.length,
        itemListElement: featured.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.title,
          url: `${SITE_URL}/docs/${item.slug}`,
        })),
      },
    ],
  };

  const sections = [
    {
      href: "/components",
      title: "Components",
      description: "Interactive React components: AI chat and chat input, chat message primitives, thermal invoice printer, announcement badges, spinners, text animations, segment docks, hold-to-delete, and more.",
      items: componentItems,
    },
    {
      href: "/blocks",
      title: "Blocks",
      description: "Full-section page blocks ready to drop in: Hero, Features, Pricing, FAQ, CTA, and Footer.",
      items: blockItems,
    },
    {
      href: "/templates",
      title: "Templates",
      description: "Multi-section landing pages assembled from odiaui blocks, including Fintech, Splitly, and Axon Agents.",
      items: templateItems,
    },
  ];

  const overview = (
    <div className="space-y-8">
      <div className="space-y-7">
        {featured.map((item, idx) => (
          <Preview key={item.slug} item={item} eager={idx < 2} />
        ))}
      </div>

      {/* Category directory */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">Browse catalog</h2>
          <span className="font-mono text-xs text-muted-foreground">{items.length} items</span>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {sections.map((section) => (
            <div key={section.href} className="relative mb-1.5 ml-1">
              <div
                aria-hidden
                className="bg-arch-hatch pointer-events-none absolute -bottom-[4px] -left-[4px] right-[4px] top-[4px] rounded-[10px] border border-line"
              />
              <Link
                href={section.href}
                className="group relative z-[1] flex h-full flex-col justify-between rounded-[10px] border border-line bg-surface p-4 transition-colors hover:border-fg/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CategoryIcon category={section.title} className="size-3.5 shrink-0 text-muted-foreground" />
                      <h3 className="text-sm font-semibold text-fg">{section.title}</h3>
                    </div>
                    <span className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {section.items.length}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{section.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-fg group-hover:underline">
                  <span>explore</span>
                  <span aria-hidden>→</span>
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const info = (
    <Card>
      <div className="space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-base font-semibold tracking-[-0.015em] text-fg">Built to copy, paste, and own</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            odiaui is an open-source React component and UI block library built on the shadcn registry. Every item installs directly into your codebase so you can edit markup, motion, and tokens freely.
          </p>
        </div>
        <Code lang="bash" title="quick-install" code="npx shadcn@latest add https://odiaui.xyz/r/inky-chat.json" />
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
          <Link href="/docs/installation" className="font-medium text-fg underline">
            installation guide →
          </Link>
          <Link href="/components" className="text-muted-foreground hover:text-fg hover:underline">
            browse components
          </Link>
          <Link href="/legal" className="text-muted-foreground hover:text-fg hover:underline">
            MIT license &amp; legal
          </Link>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Architectural hero inspired by technical wireframe cards & monospace callouts */}
      <header className="space-y-4 pt-1">
        {/* Top callout row with T-leader lines */}
        <div className="flex flex-wrap items-end justify-between gap-4 px-1">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2.5">
              <img
                src="/profile.jpg"
                alt="Rudran Boitei (@rudranboitei)"
                width={28}
                height={28}
                className="size-7 rounded-md border border-line object-cover"
              />
              <span className="font-mono text-xs text-muted-foreground">
                odiaui.xyz <span className="mx-1 text-line">/</span>{" "}
                <a
                  href="https://github.com/rudranboitei"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-fg hover:underline"
                >
                  @rudranboitei
                </a>
              </span>
            </div>
            <div className="ml-3.5 mt-1.5 flex items-center" aria-hidden>
              <span className="h-3 w-px bg-line" />
            </div>
          </div>

          {/* Mini branch bar */}
          <div className="relative mb-1 ml-1">
            <div
              aria-hidden
              className="bg-arch-hatch pointer-events-none absolute -bottom-[3px] -left-[3px] right-[3px] top-[3px] rounded-lg border border-line"
            />
            <div className="bg-dot-grid relative z-[1] flex flex-wrap items-center gap-3 rounded-lg border border-line px-3 py-1.5 font-mono text-xs">
              <Link href="/components" className="inline-flex items-center gap-1.5 text-fg hover:underline">
                <ComponentIcon className="size-3.5 shrink-0 text-muted-foreground" />
                <span>components</span>
              </Link>
              <Link href="/blocks" className="inline-flex items-center gap-1.5 text-fg hover:underline">
                <BlocksIcon className="size-3.5 shrink-0 text-muted-foreground" />
                <span>blocks</span>
              </Link>
              <Link href="/templates" className="inline-flex items-center gap-1.5 text-fg hover:underline">
                <TemplatesIcon className="size-3.5 shrink-0 text-muted-foreground" />
                <span>templates</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main architectural hero card */}
        <Card className="bg-dot-grid p-5 sm:p-6">
          <div className="space-y-4">
            <div>
              <h1 className="text-2xl font-semibold leading-[1.2] tracking-[-0.025em] text-fg sm:text-[30px]">
                Crafted React components &amp; UI blocks.
              </h1>
              <p className="mt-1.5 max-w-[600px] text-sm leading-relaxed text-muted-foreground">
                Built on the shadcn registry with Tailwind CSS v4 and Motion. Inspect live previews below, install with one CLI command, or grab the source directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3 font-mono text-xs text-muted-foreground">
              <Link href="/components" className="inline-flex items-center gap-1.5 hover:text-fg">
                <span className="text-fg">{componentItems.length}</span> components
              </Link>
              <Link href="/blocks" className="inline-flex items-center gap-1.5 hover:text-fg">
                <span className="text-fg">{blockItems.length}</span> blocks
              </Link>
              <Link href="/templates" className="inline-flex items-center gap-1.5 hover:text-fg">
                <span className="text-fg">{templateItems.length}</span> templates
              </Link>
              <span className="sm:ml-auto">tailwind v4 · motion</span>
            </div>
          </div>
        </Card>

        {/* Bottom callout ticks */}
        <div className="hidden grid-cols-2 px-6 font-mono text-[11px] text-muted-foreground sm:grid">
          <div className="flex flex-col items-start">
            <span className="ml-6 h-3 w-px bg-line" aria-hidden />
            <span className="-mt-px ml-3 h-px w-6 bg-line" aria-hidden />
            <span className="mt-1">live previews</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="mr-6 h-3 w-px bg-line" aria-hidden />
            <span className="-mt-px mr-3 h-px w-6 bg-line" aria-hidden />
            <span className="mt-1">shadcn registry cli</span>
          </div>
        </div>

        {/* macOS-styled quick CLI block */}
        <Code lang="bash" title="terminal — quick add" code="npx shadcn@latest add https://odiaui.xyz/r/inky-chat.json" />
      </header>

      <Tabs
        right={
          <Link href="/components" className="font-mono text-xs text-muted-foreground hover:text-fg hover:underline">
            all {items.length} items →
          </Link>
        }
        tabs={[
          { label: `featured (${featured.length})`, node: overview },
          { label: "information", node: info },
        ]}
      />
    </div>
  );
}
