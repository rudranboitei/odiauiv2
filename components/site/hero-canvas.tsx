import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "./icons";
import { Copy } from "./copy";

const COMMAND = "npx shadcn@latest add https://odiaui.xyz/r/magnetic-letters.json";

export function HeroCanvas({ totalCount, preview }: { totalCount: number; preview: ReactNode }) {
  return (
    <section className="px-4 pt-6 sm:px-6 lg:px-8">
      <div className="pine-hero-bg mx-auto flex max-w-[1200px] flex-col items-center rounded-[24px] border border-line px-5 py-12 text-center text-fg sm:px-8 sm:py-16">
        <h1 className="max-w-[760px] text-balance text-[clamp(2.35rem,5.4vw,4.1rem)] font-bold leading-[1.02] tracking-[-0.04em]">
          Components, not boilerplate
        </h1>
        <p className="mt-4 max-w-[500px] text-[15px] leading-relaxed text-muted-foreground">
          {totalCount} open-source React components, blocks and templates. Built with Motion and Tailwind CSS v4.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          <Link href="/components" className="btn-primary h-9 px-4.5 text-[13px]">
            <span>Browse components</span>
            <ArrowRightIcon className="size-3.5" />
          </Link>
          <Link href="/docs/installation" className="btn-secondary h-9 px-4 text-[13px]">
            Installation
          </Link>
        </div>
        <div className="mt-5 flex w-full max-w-[560px] items-center gap-1.5 rounded-full border border-line bg-surface-elevated p-1 pl-4">
          <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-left font-mono text-[11.5px] text-muted-foreground">
            {COMMAND}
          </code>
          <Copy
            text={COMMAND}
            iconOnly
            className="grid size-8 shrink-0 place-items-center rounded-full bg-fg text-bg transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          />
        </div>
        <div className="relative mt-9 flex h-[300px] w-full max-w-[720px] items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface p-4 text-fg">
          {preview}
        </div>
      </div>
    </section>
  );
}
