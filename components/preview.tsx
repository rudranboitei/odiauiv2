import Link from "next/link";
import type { Item } from "@/lib/registry";
import { Copy } from "./copy";
import { Card } from "./card";
import { FullPreviewActions } from "./full-preview";

export const Stage = ({ children }: { children: React.ReactNode }) => (
  <div className="relative isolate grid aspect-[15/11] w-full place-items-center overflow-hidden bg-panel p-5">
    {children}
  </div>
);

export function Preview({ item }: { item: Item }) {
  return (
    <Card href={`/docs/${item.slug}`}>
      <Stage>{item.preview}</Stage>
      <h2 className="mt-6"><Link href={`/docs/${item.slug}`} className="hover:underline">{item.title}</Link></h2>
      <p className="text-muted">{item.text}</p>
      <div className="mt-3 flex gap-1.5">
        {item.tags.map((t) => <span key={t} className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted">{t}</span>)}
      </div>
      <p className="mt-3 text-xs text-muted">Published on Dec 17, 2026</p>
      <div className="flex flex-wrap gap-3 text-xs text-muted">
        <Copy className="hover:text-fg" label="Copy install command" text={`npx shadcn@latest add https://odiaui.xyz/r/${item.slug}.json`} />
        <Link href={`/docs/${item.slug}`} className="hover:text-fg">View docs</Link>
        {item.category === "block" && <FullPreviewActions slug={item.slug} title={item.title} />}
      </div>
    </Card>
  );
}
