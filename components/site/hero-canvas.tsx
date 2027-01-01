import Link from "next/link";
import type { ReactNode } from "react";
import { Copy } from "./copy";

const COMMAND = "npx shadcn@latest add https://odiaui.xyz/r/magnetic-letters.json";

export function HeroCanvas({ totalCount, preview }: { totalCount: number; preview: ReactNode }) {
  return (
    <section className="px-3 pt-3 sm:px-5">
      <div className="pine-hero-bg mx-auto flex max-w-[1440px] flex-col items-center rounded-[32px] px-5 py-14 text-center text-white sm:py-20">
        <h1 className="max-w-[800px] text-balance text-[clamp(2.85rem,7vw,5.2rem)] font-bold leading-[1] tracking-[-0.045em]">
          Components, not boilerplate
        </h1>
        <p className="mt-6 max-w-[520px] text-lg font-medium leading-relaxed">
          {totalCount} open-source React components, blocks and templates. Built with Motion and Tailwind CSS v4.
        </p>
        <Link href="/components" className="mt-8 inline-flex h-14 items-center rounded-full bg-[#08080a] px-8 text-base font-semibold text-white shadow-lg">
          Browse components
        </Link>
        <div className="mt-6 flex w-full max-w-[600px] items-center gap-2 rounded-full bg-white p-2 pl-5">
          <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-left font-mono text-xs text-[#0d0d0d]">
            {COMMAND}
          </code>
          <Copy text={COMMAND} iconOnly className="grid size-10 shrink-0 place-items-center rounded-full bg-[#08080a] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" />
        </div>
        <div style={{ "--fg": "#ffffff", "--muted": "#f1f7fc", "--color-muted-foreground": "#f1f7fc" } as React.CSSProperties} className="relative mt-10 flex h-[320px] w-full max-w-[720px] items-center justify-center overflow-hidden rounded-[28px] border border-white/30 bg-[#2f5f8c]/35 p-4 text-fg">
          {preview}
        </div>
      </div>
    </section>
  );
}
