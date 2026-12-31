import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blockItems, componentItems, items, templateItems, type Item } from "@/lib/registry";
import { AUTHOR_NAME, AUTHOR_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { CatalogCard } from "@/components/site/catalog-card";
import { resolveItemGroupLabel } from "@/components/site/catalog-page";
import { HeroCanvas } from "@/components/site/hero-canvas";
import { NEW_SLUGS } from "@/lib/nav";
import { Command } from "@/components/site/install";

export const metadata = createMetadata({ path: "/" });

const FEATURED_COMPONENT_SLUGS = [
  "ai-chat-input",
  "magnetic-letters",
  "lanyard-id-card",
  "hold-to-delete",
  "invoice-printer",
  "segment-dock",
] as const;

const FEATURED_BLOCK_SLUGS = [
  "portfolio-hero",
  "hero-fintech",
  "splitly-hero",
] as const;

function pickItems(slugs: readonly string[]): Item[] {
  return slugs
    .map((slug) => items.find((item) => item.slug === slug))
    .filter((item): item is Item => Boolean(item));
}

export default function Home() {
  const featuredComponents = pickItems(FEATURED_COMPONENT_SLUGS);
  const featuredBlocks = pickItems(FEATURED_BLOCK_SLUGS);
  const featuredTemplates = templateItems.slice(0, 3);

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
        numberOfItems: featuredComponents.length + featuredBlocks.length,
        itemListElement: [...featuredComponents, ...featuredBlocks].map((item, idx) => ({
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
      title: "Featured components",
      subtitle: `${componentItems.length} interactive primitives, AI chat UI, and kinetic text effects.`,
      href: "/components",
      linkLabel: `All ${componentItems.length} components`,
      list: featuredComponents,
      eagerCount: 6,
    },
    {
      title: "Interactive blocks",
      subtitle: `${blockItems.length} responsive hero, pricing, FAQ, and feature sections.`,
      href: "/blocks",
      linkLabel: `All ${blockItems.length} blocks`,
      list: featuredBlocks,
      eagerCount: 3,
    },
    {
      title: "Production templates",
      subtitle: `${templateItems.length} complete multi-section landing pages ready to ship.`,
      href: "/templates",
      linkLabel: `All ${templateItems.length} templates`,
      list: featuredTemplates,
      eagerCount: 3,
    },
  ];

  return (
    <div className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <HeroCanvas />

      <div className="mx-auto max-w-[1280px] space-y-14 px-4 pt-4 sm:px-6 lg:px-8">
        {sections.map((section) => (
          <section key={section.title} className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                  {section.title}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground sm:text-[13.5px]">
                  {section.subtitle}
                </p>
              </div>
              <Link
                href={section.href}
                className="btn-secondary h-8 px-3.5 text-xs"
              >
                <span>{section.linkLabel}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {section.list.map((item, idx) => (
                <CatalogCard
                  key={item.slug}
                  slug={item.slug}
                  title={item.title}
                  groupLabel={resolveItemGroupLabel(item)}
                  isNew={NEW_SLUGS.has(item.slug)}
                  eager={idx < section.eagerCount}
                >
                  {item.preview}
                </CatalogCard>
              ))}
            </div>
          </section>
        ))}

        {/* Compact Quickstart CLI Bar */}
        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className="space-y-1.5">
              <h2 className="text-lg font-semibold tracking-tight text-fg sm:text-xl">
                Install straight into your repo
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13.5px]">
                Add any component, block, or template with the shadcn CLI. Full source ownership, MIT licensed.
              </p>
            </div>
            <Command
              args="add https://odiaui.xyz/r/ai-chat-input.json"
              helperText="Setup guide:"
              helperHref="/docs/installation"
              helperLinkLabel="Installation"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
