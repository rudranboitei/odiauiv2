import Link from "next/link";
import { blockItems, componentItems, items, templateItems, type Item } from "@/lib/registry";
import { AUTHOR_NAME, AUTHOR_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { CatalogCard } from "@/components/site/catalog-card";
import { HeroCanvas } from "@/components/site/hero-canvas";
import { HowItWorksShowcase } from "@/components/site/how-it-works-showcase";
import {
  ArrowRightIcon,
  BlocksIcon,
  CheckDuotoneIcon,
  ChevronRightIcon,
  CraftDuotoneIcon,
  LayersDuotoneIcon,
} from "@/components/site/icons";
import { LazyStage } from "@/components/site/lazy-stage";

export const metadata = createMetadata({ path: "/" });

function findItem(slug: string): Item | undefined {
  return items.find((item) => item.slug === slug);
}

export default function Home() {
  const holdToDelete = findItem("hold-to-delete");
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
    <div className="space-y-20 pb-14 sm:space-y-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1. Smooth Blue Hero */}
      <HeroCanvas totalCount={totalCount} />

      {/* 2. Preview-First 2-Column Highlight Cards (minimal padding, live demo dominates) */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <h2 className="flex flex-wrap items-center justify-center gap-3 text-center text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.04em] text-fg">
          <span>Build</span>
          <span className="icon-tile inline-grid size-10 sm:size-11" aria-hidden>
            <LayersDuotoneIcon className="size-5" />
          </span>
          <span>faster with odiaui</span>
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-2">
          {holdToDelete && (
            <article className="soft-card group flex flex-col p-1.5">
              <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-[20px] bg-bg p-4 sm:h-[340px]">
                <LazyStage eager flush compact>
                  {holdToDelete.preview}
                </LazyStage>
              </div>
              <div className="flex items-center justify-between gap-3 px-3 py-2.5">
                <span className="text-[14px] font-medium text-fg">Components</span>
                <Link
                  href="/components"
                  className="inline-flex h-7 items-center gap-1 rounded-full bg-bg px-3 text-[11.5px] font-medium text-fg shadow-[0_1px_2px_rgba(13,13,13,0.06)] transition-all hover:shadow-[0_4px_12px_-4px_rgba(13,13,13,0.16)]"
                >
                  <span>Explore</span>
                  <ChevronRightIcon className="size-3 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          )}

          {magneticLetters && (
            <article className="soft-card group flex flex-col p-1.5">
              <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-[20px] bg-bg p-4 sm:h-[340px]">
                <LazyStage eager flush compact>
                  {magneticLetters.preview}
                </LazyStage>
              </div>
              <div className="flex items-center justify-between gap-3 px-3 py-2.5">
                <span className="text-[14px] font-medium text-fg">Text &amp; Motion</span>
                <Link
                  href="/components?group=text"
                  className="inline-flex h-7 items-center gap-1 rounded-full bg-bg px-3 text-[11.5px] font-medium text-fg shadow-[0_1px_2px_rgba(13,13,13,0.06)] transition-all hover:shadow-[0_4px_12px_-4px_rgba(13,13,13,0.16)]"
                >
                  <span>Explore</span>
                  <ChevronRightIcon className="size-3 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* 3. How odiaui works */}
      <HowItWorksShowcase />

      {/* 4. Dominant 2x2 Live Showcase Grid (minimal padding, zero noise) */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="flex flex-wrap items-center gap-3 text-[clamp(1.9rem,4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.04em] text-fg">
            <span className="icon-tile inline-grid size-10 sm:size-11" aria-hidden>
              <BlocksIcon className="size-5" />
            </span>
            <span>Featured components</span>
          </h2>
          <Link href="/components" className="btn-secondary h-9 px-4 text-xs">
            <span>View all {componentItems.length}</span>
            <ArrowRightIcon className="size-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
          {showcaseItems.map((item) => (
            <CatalogCard key={item.slug} slug={item.slug} title={item.title} wide eager>
              {item.preview}
            </CatalogCard>
          ))}
        </div>
      </section>

      {/* 5. Compact 3-Step Workflow */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <h2 className="flex flex-wrap items-center justify-center gap-3 text-center text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.04em] text-fg">
          <span>Add components</span>
          <span className="icon-tile inline-grid size-10 sm:size-11" aria-hidden>
            <CraftDuotoneIcon className="size-5" />
          </span>
          <span>in seconds</span>
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="pine-step-bg flex flex-col justify-between rounded-[24px] p-6 text-white">
            <div className="flex items-start gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-[#0d0d0d]">
                1
              </span>
              <div>
                <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.025em]">
                  Pick a component
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/85">
                  Preview live interactions across components, blocks, and templates.
                </p>
              </div>
            </div>
          </div>

          <div className="soft-card flex flex-col justify-between p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-bg text-xs font-bold text-fg shadow-xs">
                2
              </span>
              <div>
                <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.025em] text-fg">
                  Install via CLI
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                  One shadcn command copies TypeScript source and deps straight into your repo.
                </p>
              </div>
            </div>
          </div>

          <div className="soft-card flex flex-col justify-between p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-bg text-xs font-bold text-fg shadow-xs">
                3
              </span>
              <div>
                <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.025em] text-fg">
                  Own every line
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                  Style with Tailwind CSS v4 tokens. Zero runtime lock-in, MIT licensed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Preview-First Templates Showcase */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.04em] text-fg">
            Templates
          </h2>
          <Link href="/templates" className="btn-secondary h-9 px-4 text-xs">
            <span>All {templateItems.length} templates</span>
            <ArrowRightIcon className="size-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredTemplates.map((item) => (
            <CatalogCard key={item.slug} slug={item.slug} title={item.title} eager>
              {item.preview}
            </CatalogCard>
          ))}
        </div>
      </section>

      {/* 7. Smooth Blue Summary & CTA Band */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="pine-hero-bg relative overflow-hidden rounded-[28px] px-5 py-14 sm:rounded-[36px] sm:px-10 sm:py-20">
          <div aria-hidden className="pine-grid-overlay pointer-events-none absolute inset-0" />

          <div className="relative z-10">
            <h2 className="text-center text-[clamp(1.9rem,4.2vw,3rem)] font-bold leading-[1.06] tracking-[-0.04em] text-white">
              Everything included
            </h2>

            <div className="mx-auto mt-10 grid max-w-[1020px] grid-cols-1 items-center gap-4 md:grid-cols-3">
              <div className="floating-card flex flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Components</p>
                  <p className="mt-1.5 text-4xl font-bold tracking-[-0.04em] text-fg">
                    {componentItems.length}
                  </p>
                  <ul className="mt-4 space-y-2 text-[13px] text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckDuotoneIcon className="size-3.5 text-accent" />
                      <span>Motion 12 animations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckDuotoneIcon className="size-3.5 text-accent" />
                      <span>Copy-paste TypeScript</span>
                    </li>
                  </ul>
                </div>
                <Link href="/components" className="btn-soft mt-6 h-9 w-full text-[13px]">
                  Explore components
                </Link>
              </div>

              <div className="floating-card flex flex-col justify-between p-7 md:py-8">
                <div>
                  <p className="text-xs font-semibold text-accent">Page Blocks</p>
                  <p className="mt-1.5 text-5xl font-bold tracking-[-0.04em] text-fg">
                    {blockItems.length}
                  </p>
                  <ul className="mt-5 space-y-2 text-[13px] text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckDuotoneIcon className="size-3.5 text-accent" />
                      <span>Hero, pricing &amp; FAQ</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckDuotoneIcon className="size-3.5 text-accent" />
                      <span>Responsive mobile-first</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckDuotoneIcon className="size-3.5 text-accent" />
                      <span>Tailwind CSS v4 tokens</span>
                    </li>
                  </ul>
                </div>
                <Link href="/blocks" className="btn-primary mt-7 h-10 w-full text-[13px]">
                  <span>Browse all blocks</span>
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>

              <div className="floating-card flex flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Templates</p>
                  <p className="mt-1.5 text-4xl font-bold tracking-[-0.04em] text-fg">
                    {templateItems.length}
                  </p>
                  <ul className="mt-4 space-y-2 text-[13px] text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckDuotoneIcon className="size-3.5 text-accent" />
                      <span>App Router layouts</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckDuotoneIcon className="size-3.5 text-accent" />
                      <span>Free for client work</span>
                    </li>
                  </ul>
                </div>
                <Link href="/templates" className="btn-soft mt-6 h-9 w-full text-[13px]">
                  Explore templates
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
