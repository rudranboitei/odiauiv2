import type { Item } from "@/lib/registry";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { Preview } from "./preview";

/** Renders a section header, structured catalog JSON-LD, and architectural preview cards. */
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

  return (
    <div className="space-y-7">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="space-y-2 px-1">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[28px]">{title}</h1>
            <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              {items.length} {items.length === 1 ? "item" : "items"}
            </span>
          </div>
        </div>
        <p className="text-[14.5px] text-muted-foreground">{description}</p>
      </header>

      <div className="space-y-7">
        {items.map((item, idx) => (
          <Preview key={item.slug} item={item} eager={idx < 2} />
        ))}
      </div>
    </div>
  );
}
