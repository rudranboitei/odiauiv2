"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useOpenSearch } from "./site-shell";
import { Copy } from "./copy";
import { SearchIcon } from "./icons";
import { HoldToDeleteDemo } from "@/components/demos/hold-to-delete-demo";
import { SpinnerDemo } from "@/components/demos/spinner-demo";
import { ConfettiButtonDemo } from "@/components/demos/confetti-button-demo";
import { VelocityTiltProgressDemo } from "@/components/demos/velocity-tilt-progress-demo";
import { AiChatInputDemo } from "@/components/demos/ai-chat-input-demo";
import { GlyphShuffleDemo } from "@/components/demos/glyph-shuffle-demo";
import { SegmentDockDemo } from "@/components/demos/segment-dock-demo";
import { InkyChatDemo } from "@/components/demos/inky-chat-demo";

export function HeroSearchTrigger() {
  const openSearch = useOpenSearch();
  return (
    <button
      type="button"
      onClick={openSearch}
      className="group mx-auto flex h-11 w-full max-w-[440px] items-center justify-between gap-3 rounded-full border border-line bg-surface pl-4 pr-1.5 text-left text-sm text-muted-foreground shadow-[0_6px_24px_rgba(0,0,0,0.06)] transition-all hover:border-line-strong hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
    >
      <span className="inline-flex items-center gap-2.5 truncate">
        <SearchIcon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-fg" />
        <span className="truncate">Search components...</span>
      </span>
      <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-panel px-3 font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-fg">
        <span>⌘K</span>
        <ArrowRight className="size-3" />
      </span>
    </button>
  );
}

export type ShowcaseTabItem = {
  slug: string;
  title: string;
  category: string;
  node: ReactNode;
};

export function LivePlayground({ items }: { items: ShowcaseTabItem[] }) {
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];
  if (!current) return null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {items.map((item, idx) => {
          const selected = idx === active;
          return (
            <button
              key={item.slug}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(idx)}
              className={
                selected
                  ? "btn-primary h-8 px-4 text-xs"
                  : "btn-secondary h-8 px-4 text-xs text-muted-foreground hover:text-fg"
              }
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <div key={current.slug}>{current.node}</div>
    </div>
  );
}

function LiveComponentCard({
  title,
  slug,
  children,
  className = "",
}: {
  title: string;
  slug: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-2.5">
        <Link href={`/docs/${slug}`} className="truncate text-xs font-semibold text-fg hover:text-accent">
          {title}
        </Link>
        <div className="inline-flex shrink-0 items-center gap-0.5">
          <Copy
            iconOnly
            variant="cli"
            title={`Copy CLI for ${title}`}
            text={`npx shadcn@latest add https://odiaui.xyz/r/${slug}.json`}
          />
          <Link
            href={`/docs/${slug}`}
            aria-label={`View ${title} docs`}
            title={`Open ${title} docs`}
            className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
          >
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>

      <div className="bg-stage-canvas grid flex-1 place-items-center p-5 sm:p-6">{children}</div>
    </div>
  );
}

/** 4-card live component strip displayed in the homepage hero. */
export function HeroCardsPreview() {
  return (
    <div className="mx-auto mt-14 max-w-[1320px] px-4 sm:px-6 lg:px-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <LiveComponentCard title="Hold to Delete" slug="hold-to-delete" className="min-h-[240px]">
          <HoldToDeleteDemo />
        </LiveComponentCard>

        <LiveComponentCard title="Spinner" slug="spinner" className="min-h-[240px]">
          <SpinnerDemo />
        </LiveComponentCard>

        <LiveComponentCard
          title="Velocity Tilt Progress"
          slug="velocity-tilt-progress"
          className="min-h-[240px]"
        >
          <VelocityTiltProgressDemo />
        </LiveComponentCard>

        <LiveComponentCard title="Confetti Button" slug="confetti-button" className="min-h-[240px]">
          <ConfettiButtonDemo />
        </LiveComponentCard>
      </div>
    </div>
  );
}

/** Clean asymmetric Bento grid showcasing real interactive odiaui components. */
export function ArchitectureBento() {
  return (
    <div className="mx-auto grid max-w-[1200px] gap-4 lg:grid-cols-3">
      {/* Wide Card 1: Live AI Chat Input */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface lg:col-span-2">
        <div className="bg-stage-canvas grid min-h-[280px] flex-1 place-items-center p-5 sm:p-8">
          <AiChatInputDemo />
        </div>
        <div className="flex items-center justify-between border-t border-line px-5 py-3">
          <Link href="/docs/ai-chat-input" className="text-sm font-semibold text-fg hover:text-accent">
            AI Chat Input
          </Link>
          <div className="flex items-center gap-2">
            <Copy
              variant="cli"
              label="Copy CLI"
              text="npx shadcn@latest add https://odiaui.xyz/r/ai-chat-input.json"
            />
            <Link href="/docs/ai-chat-input" className="btn-primary h-7 px-3 text-xs">
              <span>Docs</span>
              <ArrowRight className="size-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Card 2: Live Glyph Shuffle */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="bg-stage-canvas grid min-h-[280px] flex-1 place-items-center p-5">
          <GlyphShuffleDemo />
        </div>
        <div className="flex items-center justify-between border-t border-line px-5 py-3">
          <Link href="/docs/glyph-shuffle" className="text-sm font-semibold text-fg hover:text-accent">
            Glyph Shuffle
          </Link>
          <Link
            href="/components?group=text"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-fg"
          >
            <span>Text FX</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>

      {/* Card 3: Live Segment Dock */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="bg-stage-canvas grid flex-1 place-items-center p-4">
          <SegmentDockDemo />
        </div>
        <div className="flex items-center justify-between border-t border-line px-5 py-3">
          <Link href="/docs/segment-dock" className="text-sm font-semibold text-fg hover:text-accent">
            Segment Dock
          </Link>
          <Link href="/docs/segment-dock" className="btn-secondary h-7 px-3 text-xs">
            <span>Docs</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>

      {/* Wide Card 4: Live Inky Chat */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface lg:col-span-2">
        <div className="bg-stage-canvas grid flex-1 place-items-center p-4 sm:p-6">
          <InkyChatDemo />
        </div>
        <div className="flex items-center justify-between border-t border-line px-5 py-3">
          <Link href="/docs/inky-chat" className="text-sm font-semibold text-fg hover:text-accent">
            Inky Chat
          </Link>
          <div className="flex items-center gap-2">
            <Copy
              variant="cli"
              label="Copy CLI"
              text="npx shadcn@latest add https://odiaui.xyz/r/inky-chat.json"
            />
            <Link href="/docs/inky-chat" className="btn-primary h-7 px-3 text-xs">
              <span>Docs</span>
              <ArrowRight className="size-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
