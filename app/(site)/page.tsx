import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { componentItems, blockItems, items, templateItems, type Item } from "@/lib/registry";
import { AUTHOR_NAME, AUTHOR_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { Preview } from "@/components/site/preview";
import { ComponentIcon } from "@/components/site/icons";
import {
  ArchitectureBento,
  HeroCardsPreview,
  HeroSearchTrigger,
  LivePlayground,
} from "@/components/site/home-client";

export const metadata = createMetadata({ path: "/" });

const PLAYGROUND_SLUGS = [
  "invoice-printer",
  "eraser-wrap",
  "lanyard-id-card",
  "curved-carousel",
  "rounded-carousel",
  "splitly-hero",
] as const;

export default function Home() {
  const playground = PLAYGROUND_SLUGS.map((slug) => items.find((item) => item.slug === slug)).filter(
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
        numberOfItems: playground.length,
        itemListElement: playground.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.title,
          url: `${SITE_URL}/docs/${item.slug}`,
        })),
      },
    ],
  };

  const playgroundItems = playground.map((item, idx) => ({
    slug: item.slug,
    title: item.title,
    category: item.category,
    node: <Preview item={item} eager={idx === 0} />,
  }));

  return (
    <div className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Clean, focused Hero Section */}
      <section className="pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="mx-auto max-w-[720px] px-4 text-center sm:px-6">
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-fg sm:text-5xl md:text-[54px] md:leading-[1.08]">
            React components built to copy and ship.
          </h1>

          <p className="mx-auto mt-5 max-w-[540px] text-[15.5px] leading-relaxed text-muted-foreground sm:text-base">
            Interactive UI primitives, AI chat blocks, and motion typography built with Tailwind CSS and Motion. Copy the source or install via shadcn CLI.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/components" className="btn-primary h-10 px-6 text-sm">
              <span>Browse components</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/docs/installation"
              className="btn-secondary h-10 px-6 text-sm"
            >
              <span>Installation</span>
            </Link>
          </div>

          <div className="mt-7">
            <HeroSearchTrigger />
          </div>
        </div>

        {/* Live interactive odiaui components */}
        <HeroCardsPreview />
      </section>

      {/* Bento Showcase of live odiaui components */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto mb-10 max-w-[560px] text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Real components, live in the browser
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            {componentItems.length} components, {blockItems.length} blocks, and {templateItems.length} templates ready to copy into your codebase.
          </p>
        </div>

        <ArchitectureBento />
      </section>

      {/* Interactive Playground */}
      <section className="mx-auto max-w-[980px] px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto mb-8 max-w-[520px] text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Interactive playground
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            Test 3D, WebGL, canvas, and hero components live before installing.
          </p>
        </div>

        <LivePlayground items={playgroundItems} />
      </section>

      {/* Production Templates Strip */}
      <section className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-fg">Production templates</h2>
            <p className="text-xs text-muted-foreground">Complete multi-section pages ready to ship.</p>
          </div>
          <Link href="/templates" className="inline-flex items-center gap-1 text-xs font-medium text-fg hover:text-accent">
            <span>All templates</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {templateItems.map((tpl) => (
            <Link
              key={tpl.slug}
              href={`/docs/${tpl.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-fg group-hover:text-accent">{tpl.title}</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{tpl.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Centered Card CTA styled like reference card */}
      <section className="mx-auto mt-12 max-w-[460px] px-4 sm:px-6">
        <div className="rounded-3xl border border-line bg-surface p-7 text-center shadow-[0_16px_44px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
          <div className="mx-auto icon-tile size-11">
            <ComponentIcon className="size-5" />
          </div>
          <h2 className="mt-4 text-xl font-semibold tracking-tight text-fg">
            Start building with odiaui
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            MIT-licensed React components and blocks. Install directly into your codebase with zero lock-in.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3">
            <Link href="/components" className="btn-primary h-10 w-full px-6 text-sm">
              Browse all {items.length} items
            </Link>
            <Link
              href="/docs/installation"
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-fg"
            >
              Read installation guide
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
