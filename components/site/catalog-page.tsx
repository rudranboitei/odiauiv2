import type { Item } from "@/lib/registry";
import { Preview } from "./preview";

/** Renders a section header and architectural preview cards for a collection of registry items. */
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
    <div className="space-y-7">
      <header className="space-y-2 px-1">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[28px]">{title}</h1>
            <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">
              {items.length} {items.length === 1 ? "item" : "items"}
            </span>
          </div>
        </div>
        <p className="text-[14.5px] text-muted">{description}</p>
      </header>

      <div className="space-y-7">
        {items.map((item, idx) => (
          <Preview key={item.slug} item={item} eager={idx < 2} />
        ))}
      </div>
    </div>
  );
}
