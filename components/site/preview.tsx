import Link from "next/link";
import type { Item } from "@/lib/registry";
import { Copy } from "./copy";
import { Card } from "./card";
import { FullPreviewActions } from "./full-preview";

export const Stage = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-dot-grid relative isolate grid min-h-[340px] w-full place-items-center overflow-hidden rounded-lg border border-line p-5 sm:min-h-[380px] sm:p-8">
    {children}
  </div>
);

export function Preview({ item }: { item: Item }) {
  return (
    <Card href={`/docs/${item.slug}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-[15.5px] font-semibold tracking-[-0.015em] text-fg">
          <Link href={`/docs/${item.slug}`} className="transition-colors hover:underline">
            {item.title}
          </Link>
        </h2>
        <div className="flex flex-wrap items-center gap-1.5">
          {item.tags.map((t) => (
            <span
              key={t}
              className="rounded-md border border-line bg-panel px-2 py-0.5 font-mono text-[10.5px] text-muted"
            >
              {t.toLowerCase()}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{item.text}</p>

      <div className="mt-4">
        <Stage>{item.preview}</Stage>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-3.5 text-xs">
        <div className="flex flex-wrap items-center gap-3 text-muted">
          <Link
            href={`/docs/${item.slug}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-panel px-2.5 py-1 font-mono text-[11px] font-medium text-fg transition-colors hover:border-fg/30 hover:bg-surface"
          >
            <span>docs</span>
            <span aria-hidden>↗</span>
          </Link>
          {item.fullPreview && <FullPreviewActions slug={item.slug} title={item.title} />}
        </div>

        <Copy
          label="Copy CLI"
          text={`npx shadcn@latest add https://odiaui.xyz/r/${item.slug}.json`}
        />
      </div>
    </Card>
  );
}
