import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Item } from "@/lib/registry";
import { Copy } from "./copy";
import { FullPreviewActions } from "./full-preview";
import { LazyStage } from "./lazy-stage";

export const Stage = ({
  children,
  flush = false,
}: {
  children: React.ReactNode;
  flush?: boolean;
}) => (
  <div
    className={`relative isolate grid min-h-[300px] w-full place-items-center overflow-hidden rounded-xl border bg-stage p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:min-h-[400px] sm:p-10 dark:shadow-none [&:has([data-scaled-stage])]:min-h-0 [&:has([data-scaled-stage])]:p-0 ${
      flush ? "border-black/[0.05] dark:border-white/[0.06]" : "border-line"
    }`}
  >
    {children}
  </div>
);

export function Preview({ item, eager = true }: { item: Item; eager?: boolean }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-panel p-2 transition-colors hover:border-line-strong">
      <div className="flex flex-col gap-3 px-2.5 pt-1.5 pb-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold tracking-tight text-fg">
            <Link
              href={`/docs/${item.slug}`}
              className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
            >
              {item.title}
            </Link>
          </h2>
          <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{item.text}</p>
        </div>

        <div className="inline-flex w-fit items-center gap-1.5 sm:shrink-0">
          <Copy
            variant="cli"
            label="Copy CLI"
            title={`Copy npx command for ${item.title}`}
            text={`npx shadcn@latest add https://odiaui.xyz/r/${item.slug}.json`}
          />
          {item.fullPreview && <FullPreviewActions slug={item.slug} title={item.title} compact />}
          <Link
            href={`/docs/${item.slug}`}
            className="btn-primary h-7 px-3 text-xs"
          >
            <span>Docs</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>

      <LazyStage eager={eager} flush>
        <Stage flush>{item.preview}</Stage>
      </LazyStage>
    </article>
  );
}
