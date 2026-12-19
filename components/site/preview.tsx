import Link from "next/link";
import type { Item } from "@/lib/registry";
import { Copy } from "./copy";
import { Card } from "./card";
import { FullPreviewActions } from "./full-preview";
import { LazyStage } from "./lazy-stage";

export const Stage = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-dot-grid relative isolate grid min-h-[280px] w-full place-items-center overflow-hidden rounded-lg border border-line p-4 sm:min-h-[380px] sm:p-8">
    {children}
  </div>
);

export function Preview({ item, eager = true }: { item: Item; eager?: boolean }) {
  return (
    <Card>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-[15.5px] font-semibold tracking-[-0.015em] text-fg">
          <Link
            href={`/docs/${item.slug}`}
            className="rounded transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30"
          >
            {item.title}
          </Link>
        </h2>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {item.fullPreview && <FullPreviewActions slug={item.slug} title={item.title} />}
          <Link
            href={`/docs/${item.slug}`}
            className="inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-line bg-panel/60 px-2 font-mono text-[11px] font-medium text-fg transition-colors hover:border-fg/30 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30 sm:px-2.5"
          >
            <svg aria-hidden viewBox="0 0 16 16" className="size-3 shrink-0 fill-none stroke-current opacity-75" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M9.5 2H4.5A1.5 1.5 0 0 0 3 3.5v9A1.5 1.5 0 0 0 4.5 14h7a1.5 1.5 0 0 0 1.5-1.5V5.5L9.5 2z" />
              <path d="M9.5 2v3.5H13" />
            </svg>
            <span>docs</span>
          </Link>
          <Copy
            label="copy cli"
            title={`Copy npx command for ${item.title}`}
            text={`npx shadcn@latest add https://odiaui.xyz/r/${item.slug}.json`}
          />
        </div>
      </div>

      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{item.text}</p>

      <div className="mt-4">
        <LazyStage eager={eager}>
          <Stage>{item.preview}</Stage>
        </LazyStage>
      </div>
    </Card>
  );
}
