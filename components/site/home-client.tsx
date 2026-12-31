"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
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
import { ChatMessageDemo } from "@/components/demos/chat-message-demo";
import { PromptInputDemo } from "@/components/demos/prompt-input-demo";
import { CodeBlockDemo } from "@/components/demos/chat-code-block-demo";
import { LiquidMorphDemo } from "@/components/demos/liquid-morph-demo";
import { KineticTypeDemo } from "@/components/demos/kinetic-type-demo";
import { GlyphCascadeDemo } from "@/components/demos/glyph-cascade-demo";
import { MagneticLettersDemo } from "@/components/demos/magnetic-letters-demo";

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
      className={`flex flex-col overflow-hidden rounded-2xl border border-line bg-panel p-1.5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong sm:p-2 ${className}`}
    >
      <div className="flex flex-1 items-center justify-center rounded-xl border border-black/[0.05] bg-stage p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-6 dark:border-white/[0.06] dark:shadow-none">
        <div className="flex w-full min-w-0 items-center justify-center">{children}</div>
      </div>

      <div className="flex items-center justify-between gap-2 px-2.5 pt-2.5 pb-1">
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
    </div>
  );
}

/** Lightweight one-shot viewport fade-up wrapper for smooth homepage section reveals. */
export function SmoothSection({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.section
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/** 2-row interactive showcase grid displayed below the homepage hero. */
export function HeroCardsPreview() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-2 max-w-[1280px] px-4 sm:px-6 lg:px-8"
    >
      <div className="grid gap-4 lg:grid-cols-12">
        <LiveComponentCard
          title="Magnetic Letters"
          slug="magnetic-letters"
          className="min-h-[250px] lg:col-span-7"
        >
          <MagneticLettersDemo />
        </LiveComponentCard>

        <LiveComponentCard
          title="Spinner"
          slug="spinner"
          className="min-h-[250px] lg:col-span-5"
        >
          <SpinnerDemo />
        </LiveComponentCard>

        <LiveComponentCard
          title="Hold to Delete"
          slug="hold-to-delete"
          className="min-h-[225px] lg:col-span-4"
        >
          <HoldToDeleteDemo />
        </LiveComponentCard>

        <LiveComponentCard
          title="Velocity Tilt Progress"
          slug="velocity-tilt-progress"
          className="min-h-[225px] lg:col-span-4"
        >
          <VelocityTiltProgressDemo />
        </LiveComponentCard>

        <LiveComponentCard
          title="Confetti Button"
          slug="confetti-button"
          className="min-h-[225px] lg:col-span-4"
        >
          <ConfettiButtonDemo />
        </LiveComponentCard>
      </div>
    </motion.div>
  );
}

/** Clean asymmetric Bento grid showcasing real interactive odiaui components. */
export function ArchitectureBento() {
  return (
    <div className="mx-auto grid max-w-[1200px] gap-5 lg:grid-cols-3">
      {/* Wide Card 1: Live AI Chat Input */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-panel p-2 transition-colors hover:border-line-strong lg:col-span-2">
        <div className="flex min-h-[280px] flex-1 items-center justify-center rounded-xl border border-black/[0.05] bg-stage p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-8 dark:border-white/[0.06] dark:shadow-none">
          <div className="flex w-full min-w-0 items-center justify-center">
            <AiChatInputDemo />
          </div>
        </div>
        <div className="flex items-center justify-between px-3 pt-3 pb-1.5">
          <div>
            <Link href="/docs/ai-chat-input" className="text-sm font-semibold text-fg hover:text-accent">
              AI Chat Input
            </Link>
            <p className="text-xs text-muted-foreground">Model selector, reasoning effort &amp; file dropzone</p>
          </div>
          <div className="flex items-center gap-1.5">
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
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-panel p-2 transition-colors hover:border-line-strong">
        <div className="flex min-h-[280px] flex-1 items-center justify-center rounded-xl border border-black/[0.05] bg-stage p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-white/[0.06] dark:shadow-none">
          <div className="flex w-full min-w-0 items-center justify-center">
            <GlyphShuffleDemo />
          </div>
        </div>
        <div className="flex items-center justify-between px-3 pt-3 pb-1.5">
          <div>
            <Link href="/docs/glyph-shuffle" className="text-sm font-semibold text-fg hover:text-accent">
              Glyph Shuffle
            </Link>
            <p className="text-xs text-muted-foreground">9 kinetic text effects</p>
          </div>
          <Link
            href="/components?group=text"
            className="btn-secondary h-7 px-3 text-xs"
          >
            <span>Text FX</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>

      {/* Card 3: Live Segment Dock */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-panel p-2 transition-colors hover:border-line-strong">
        <div className="flex min-h-[300px] flex-1 items-center justify-center rounded-xl border border-black/[0.05] bg-stage p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-white/[0.06] dark:shadow-none">
          <div className="flex w-full min-w-0 items-center justify-center">
            <SegmentDockDemo />
          </div>
        </div>
        <div className="flex items-center justify-between px-3 pt-3 pb-1.5">
          <div>
            <Link href="/docs/segment-dock" className="text-sm font-semibold text-fg hover:text-accent">
              Segment Dock
            </Link>
            <p className="text-xs text-muted-foreground">Spring-physics floating dock</p>
          </div>
          <Link href="/docs/segment-dock" className="btn-secondary h-7 px-3 text-xs">
            <span>Docs</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>

      {/* Wide Card 4: Live Chat Message */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-panel p-2 transition-colors hover:border-line-strong lg:col-span-2">
        <div className="flex min-h-[300px] flex-1 items-center justify-center rounded-xl border border-black/[0.05] bg-stage p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-8 dark:border-white/[0.06] dark:shadow-none">
          <div className="flex w-full min-w-0 items-center justify-center">
            <ChatMessageDemo />
          </div>
        </div>
        <div className="flex items-center justify-between px-3 pt-3 pb-1.5">
          <div>
            <Link href="/docs/chat-message" className="text-sm font-semibold text-fg hover:text-accent">
              Chat Message
            </Link>
            <p className="text-xs text-muted-foreground">Avatars, bubbles, headers &amp; message actions</p>
          </div>
          <div className="flex items-center gap-1.5">
            <Copy
              variant="cli"
              label="Copy CLI"
              text="npx shadcn@latest add https://odiaui.xyz/r/chat-message.json"
            />
            <Link href="/docs/chat-message" className="btn-primary h-7 px-3 text-xs">
              <span>Docs</span>
              <ArrowRight className="size-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const AI_SUITE_LINKS = [
  { label: "Prompt Input", href: "/docs/prompt-input" },
  { label: "Code Block", href: "/docs/chat-code-block" },
  { label: "Reasoning", href: "/docs/reasoning" },
  { label: "Tool", href: "/docs/tool" },
  { label: "Markdown", href: "/docs/markdown" },
  { label: "Suggestion", href: "/docs/suggestion" },
  { label: "Scroller", href: "/docs/message-scroller" },
];

const TEXT_SUITE_LINKS = [
  { label: "Liquid Morph", href: "/docs/liquid-morph" },
  { label: "Kinetic Type", href: "/docs/kinetic-type" },
  { label: "Glyph Cascade", href: "/docs/glyph-cascade" },
  { label: "Depth Reveal", href: "/docs/depth-reveal" },
  { label: "Magnetic Letters", href: "/docs/magnetic-letters" },
  { label: "Pixel Dissolve", href: "/docs/pixel-dissolve" },
  { label: "Perspective Flip", href: "/docs/perspective-flip" },
];

/** Two-column interactive suite spotlight for AI Chat & Motion Text FX. */
export function SuiteSpotlight() {
  const [aiTab, setAiTab] = useState(0);
  const [textTab, setTextTab] = useState(0);

  const aiDemos = [
    { label: "Prompt Input", node: <PromptInputDemo /> },
    { label: "Code Block", node: <CodeBlockDemo /> },
    { label: "Chat Thread", node: <ChatMessageDemo /> },
  ];

  const textDemos = [
    { label: "Liquid Morph", node: <LiquidMorphDemo /> },
    { label: "Kinetic Type", node: <KineticTypeDemo /> },
    { label: "Glyph Cascade", node: <GlyphCascadeDemo /> },
  ];

  return (
    <div className="mx-auto grid max-w-[1200px] gap-5 lg:grid-cols-2">
      {/* AI & Chat Suite */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-panel p-2">
        <div className="flex flex-col gap-4 rounded-xl border border-black/[0.05] bg-stage p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-6 dark:border-white/[0.06] dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold tracking-tight text-fg">AI &amp; Chat Primitives</h3>
              <p className="text-xs text-muted-foreground">Composable streaming chat building blocks</p>
            </div>
            <div className="flex items-center gap-1">
              {aiDemos.map((tab, idx) => (
                <button
                  key={tab.label}
                  type="button"
                  aria-pressed={aiTab === idx}
                  onClick={() => setAiTab(idx)}
                  className={
                    aiTab === idx
                      ? "btn-primary h-7 px-2.5 text-[11px]"
                      : "rounded-full px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
                  }
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            key={aiDemos[aiTab].label}
            className="flex min-h-[240px] items-center justify-center py-4"
          >
            <div className="flex w-full min-w-0 items-center justify-center">{aiDemos[aiTab].node}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-2.5 pt-3 pb-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {AI_SUITE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-line bg-stage px-2.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-line-strong hover:text-fg"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/components?group=ai"
            className="inline-flex items-center gap-1 text-xs font-medium text-fg hover:text-accent"
          >
            <span>All AI</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>

      {/* Motion Typography Suite */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-panel p-2">
        <div className="flex flex-col gap-4 rounded-xl border border-black/[0.05] bg-stage p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-6 dark:border-white/[0.06] dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold tracking-tight text-fg">Text Animations</h3>
              <p className="text-xs text-muted-foreground">Motion &amp; canvas typography effects</p>
            </div>
            <div className="flex items-center gap-1">
              {textDemos.map((tab, idx) => (
                <button
                  key={tab.label}
                  type="button"
                  aria-pressed={textTab === idx}
                  onClick={() => setTextTab(idx)}
                  className={
                    textTab === idx
                      ? "btn-primary h-7 px-2.5 text-[11px]"
                      : "rounded-full px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
                  }
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            key={textDemos[textTab].label}
            className="flex min-h-[240px] items-center justify-center py-4"
          >
            <div className="flex w-full min-w-0 items-center justify-center">{textDemos[textTab].node}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-2.5 pt-3 pb-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {TEXT_SUITE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-line bg-stage px-2.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-line-strong hover:text-fg"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/components?group=text"
            className="inline-flex items-center gap-1 text-xs font-medium text-fg hover:text-accent"
          >
            <span>All Text FX</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
