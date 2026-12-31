import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { componentItems, blockItems, items, templateItems, type Item } from "@/lib/registry";
import { AUTHOR_NAME, AUTHOR_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { Preview } from "@/components/site/preview";
import { Command } from "@/components/site/install";
import { FullPreviewActions } from "@/components/site/full-preview";
import { BrandMark } from "@/components/site/icons";
import {
  ArchitectureBento,
  HeroCardsPreview,
  LivePlayground,
  SmoothSection,
  SuiteSpotlight,
} from "@/components/site/home-client";
import { HeroCanvas } from "@/components/site/hero-canvas";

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

      {/* Hero Section */}
      <HeroCanvas />

      {/* Live interactive odiaui components */}
      <section className="pb-12 sm:pb-16">
        <HeroCardsPreview />
      </section>

      {/* Bento Showcase of live odiaui components */}
      <SmoothSection className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto mb-10 max-w-[580px] text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Primitives &amp; Motion
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Real components, live in the browser
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            {componentItems.length} components, {blockItems.length} blocks, and {templateItems.length} templates ready to copy straight into your repo.
          </p>
        </div>

        <ArchitectureBento />
      </SmoothSection>

      {/* Interactive Suites: AI Chat & Text Animations */}
      <SmoothSection className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto mb-10 max-w-[580px] text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Focused Suites
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Composable AI chat &amp; kinetic type
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Switch between live examples below or jump directly to any primitive.
          </p>
        </div>

        <SuiteSpotlight />
      </SmoothSection>

      {/* Interactive 3D, Canvas & Hero Playground */}
      <SmoothSection className="mx-auto max-w-[980px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto mb-8 max-w-[540px] text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Playground
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Test physics, 3D &amp; WebGL live
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
            Interact with full-fidelity components before installing a single file.
          </p>
        </div>

        <LivePlayground items={playgroundItems} />
      </SmoothSection>

      {/* Production Templates Visual Showcase */}
      <SmoothSection className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Templates
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
              Production landing pages
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Complete multi-section templates with metadata, layouts, and responsive sections.
            </p>
          </div>
          <Link href="/templates" className="btn-secondary h-9 px-4 text-xs">
            <span>All templates</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {templateItems.map((tpl) => (
            <article
              key={tpl.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-panel p-2 transition-colors hover:border-line-strong"
            >
              <div className="overflow-hidden rounded-xl border border-black/[0.05] bg-stage shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-white/[0.06] dark:shadow-none">
                {tpl.preview}
              </div>

              <div className="flex items-center justify-between gap-3 px-3 pt-3 pb-1.5">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-fg">
                    <Link href={`/docs/${tpl.slug}`} className="hover:text-accent">
                      {tpl.title}
                    </Link>
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{tpl.text}</p>
                </div>

                <div className="inline-flex shrink-0 items-center gap-1">
                  {tpl.fullPreview && (
                    <FullPreviewActions slug={tpl.slug} title={tpl.title} compact />
                  )}
                  <Link href={`/docs/${tpl.slug}`} className="btn-primary h-7 px-3 text-xs">
                    <span>Docs</span>
                    <ArrowRight className="size-3" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SmoothSection>

      {/* Install & Closing CTA */}
      <SmoothSection className="mx-auto mt-6 max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-line bg-panel p-6 sm:p-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="min-w-0 space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Developer Workflow
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                One CLI command. Full source ownership.
              </h2>
              <p className="max-w-[520px] text-sm leading-relaxed text-muted-foreground">
                Install any component, block, or template straight into your project with the shadcn CLI. Edit styles, motion, and markup directly.
              </p>
            </div>

            <div className="grid gap-2.5 text-xs text-muted-foreground sm:grid-cols-3">
              {[
                "Copy-paste or shadcn CLI",
                "Tailwind v4 & Motion ready",
                "MIT licensed, zero lock-in",
              ].map((point) => (
                <div key={point} className="inline-flex items-center gap-2 text-fg/90">
                  <span className="grid size-4 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-2.5" />
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <Command
              args="add https://odiaui.xyz/r/ai-chat-input.json"
              helperText="Works with"
              helperHref="/docs/installation"
              helperLinkLabel="Next.js & Vite"
            />
          </div>

          <div className="rounded-2xl border border-line bg-stage p-6 text-center shadow-[0_12px_36px_rgba(0,0,0,0.05)] sm:p-7 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <div className="mx-auto icon-tile size-11">
              <BrandMark className="size-5" />
            </div>
            <h3 className="mt-4 text-lg font-semibold tracking-tight text-fg">
              Start building with odiaui
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Explore all {componentItems.length} components, {blockItems.length} page blocks, and {templateItems.length} complete templates.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link href="/components" className="btn-primary h-10 w-full px-6 text-sm">
                <span>Browse all {items.length} items</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/docs/installation" className="btn-secondary h-10 w-full px-6 text-sm">
                Read installation guide
              </Link>
            </div>
          </div>
        </div>
      </SmoothSection>
    </div>
  );
}
