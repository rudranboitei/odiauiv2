import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Item } from "@/lib/registry";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { CatalogGrid } from "./catalog-filter";
import { Preview } from "./preview";
import { PageWithToc, type TocEntry } from "./toc";

/** Renders a section header, structured catalog JSON-LD, interactive filter, and preview cards. */
export function CatalogPage({
  title,
  description,
  path,
  items,
}: {
  title: string;
  description: string;
  path: string;
  items: readonly Item[];
}) {
  const pageUrl = `${SITE_URL}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${title} — ${SITE_NAME}`,
        description,
        url: pageUrl,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: title, item: pageUrl },
        ],
      },
      {
        "@type": "ItemList",
        name: `odiaui ${title}`,
        numberOfItems: items.length,
        itemListElement: items.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.title,
          description: item.text,
          url: `${SITE_URL}/docs/${item.slug}`,
        })),
      },
    ],
  };

  const toc: TocEntry[] = items.slice(0, 12).map((item) => ({
    id: item.slug,
    label: item.title,
  }));

  const entries = items.map((item, idx) => ({
    slug: item.slug,
    title: item.title,
    text: item.text,
    tags: item.tags,
    node: <Preview item={item} eager={idx < 2} />,
  }));

  return (
    <PageWithToc
      toc={toc}
      ctaTitle="Install via CLI"
      ctaBody="Every item installs straight into your codebase with the shadcn CLI."
      ctaHref="/docs/installation"
      ctaLabel="Installation guide"
    >
      <div className="space-y-7">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-fg">
            Home
          </Link>
          <ChevronRight className="size-3.5 shrink-0 opacity-60" />
          <span className="font-medium text-fg">{title}</span>
        </nav>

        <header className="space-y-2">
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h1>
            <span className="font-mono text-xs text-muted-foreground">{items.length} items</span>
          </div>
          <p className="max-w-[660px] text-[15.5px] leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </header>

        <CatalogGrid entries={entries} categoryTitle={title} />
      </div>
    </PageWithToc>
  );
}
