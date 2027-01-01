import Link from "next/link";
import { blockItems, componentItems, items, templateItems, type Item } from "@/lib/registry";
import { AUTHOR_NAME, AUTHOR_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { CatalogCard } from "@/components/site/catalog-card";
import { HeroCanvas } from "@/components/site/hero-canvas";
import { HowItWorksShowcase } from "@/components/site/how-it-works-showcase";
import {
  ArrowRightIcon,
  BlocksIcon,
} from "@/components/site/icons";

export const metadata = createMetadata({ path: "/" });

function findItem(slug: string): Item | undefined {
  return items.find((item) => item.slug === slug);
}

export default function Home() {
  const magneticLetters = findItem("magnetic-letters");
  const lanyard = findItem("lanyard-id-card");
  const invoicePrinter = findItem("invoice-printer");
  const segmentDock = findItem("segment-dock");
  const eraserWrap = findItem("eraser-wrap");
  const featuredTemplates = templateItems.slice(0, 3);
  const totalCount = componentItems.length + blockItems.length + templateItems.length;

  const showcaseItems = [lanyard, invoicePrinter, segmentDock, eraserWrap].filter(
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
        numberOfItems: showcaseItems.length,
        itemListElement: showcaseItems.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.title,
          url: `${SITE_URL}/docs/${item.slug}`,
        })),
      },
    ],
  };

  return (
    <div className="space-y-14 pb-12 sm:space-y-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1. Smooth Blue Hero */}
      <HeroCanvas totalCount={totalCount} preview={magneticLetters?.preview} />

      <HowItWorksShowcase />

      {/* 4. Dominant 2x2 Live Showcase Grid (minimal padding, zero noise) */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="flex flex-wrap items-center gap-2.5 text-[clamp(1.55rem,3vw,2.1rem)] font-bold leading-[1.1] tracking-[-0.035em] text-fg">
            <span className="icon-tile inline-grid size-9" aria-hidden>
              <BlocksIcon className="size-5" />
            </span>{" "}
            <span>Featured components</span>
          </h2>
          <Link href="/components" className="btn-secondary h-8 px-3.5 text-xs">
            <span>View all {componentItems.length}</span>
            <ArrowRightIcon className="size-3.5" />
          </Link>
        </div>

        <nav aria-label="Component categories" className="mt-4 flex flex-wrap gap-1.5">
          <Link href="/components" className="btn-soft h-8 px-3 text-xs">All</Link>
          <Link href="/components?group=text" className="btn-soft h-8 px-3 text-xs">Text animations</Link>
        </nav>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {showcaseItems.map((item) => (
            <CatalogCard key={item.slug} slug={item.slug} title={item.title} wide>
              {item.preview}
            </CatalogCard>
          ))}
        </div>
      </section>

      {/* 6. Preview-First Templates Showcase */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(1.55rem,3vw,2.1rem)] font-bold leading-[1.1] tracking-[-0.035em] text-fg">
            Templates
          </h2>
          <Link href="/templates" className="btn-secondary h-8 px-3.5 text-xs">
            <span>All {templateItems.length} templates</span>
            <ArrowRightIcon className="size-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
          {featuredTemplates.map((item) => (
            <CatalogCard key={item.slug} slug={item.slug} title={item.title}>
              {item.preview}
            </CatalogCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[720px] px-4 text-center">
        <h2 className="text-2xl font-bold tracking-[-0.03em] text-fg">Start building</h2>
        <p className="mt-2.5 text-sm text-muted-foreground">
          {componentItems.length} components, {blockItems.length} blocks and {templateItems.length} templates, MIT licensed.
        </p>
        <Link href="/components" className="btn-primary mt-5 h-9 px-4.5 text-[13px]">Browse components</Link>
      </section>
    </div>
  );
}
