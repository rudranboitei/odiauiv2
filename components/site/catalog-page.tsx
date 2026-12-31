import type { Item } from "@/lib/registry";
import { NEW_SLUGS } from "@/lib/nav";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { CatalogGrid, type CatalogEntry } from "./catalog-filter";

export function resolveItemGroupLabel(item: Item): string {
  if (item.category === "block") {
    if (item.tags.includes("Splitly") || item.title.includes("Splitly")) return "Splitly Block";
    if (item.tags.includes("Fintech") || item.title.includes("Fintech")) return "Fintech Block";
    if (item.tags.includes("Hero")) return "Hero Block";
    return "Block";
  }
  if (item.category === "template") {
    return "Template";
  }
  if (item.tags.includes("AI")) return "AI & Chat";
  if (item.tags.includes("Text")) return "Text Animation";
  return "Component";
}

/** Renders a clean visual-first 3-column catalog with floating search, filter, and sort dock. */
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

  const entries: CatalogEntry[] = items.map((item) => ({
    slug: item.slug,
    title: item.title,
    text: item.text,
    tags: item.tags,
    groupLabel: resolveItemGroupLabel(item),
    isNew: NEW_SLUGS.has(item.slug),
    node: item.preview,
  }));

  return (
    <div className="mx-auto max-w-[1280px] px-4 pt-10 pb-28 sm:px-6 lg:px-8 lg:pt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CatalogGrid entries={entries} categoryTitle={title} description={description} />
    </div>
  );
}
