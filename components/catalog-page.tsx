import type { Item } from "@/lib/registry";
import { Preview } from "./preview";

/** Renders a section header and preview feed for a collection of registry items. */
export function CatalogPage({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: readonly Item[];
}) {
  return (
    <>
      <header className="border-b border-line px-5 pb-6 pt-[76px] sm:px-9">
        <h1 className="text-lg font-medium">{title}</h1>
        <p className="text-muted">{description}</p>
      </header>
      {items.map((item) => (
        <Preview key={item.slug} item={item} />
      ))}
    </>
  );
}
