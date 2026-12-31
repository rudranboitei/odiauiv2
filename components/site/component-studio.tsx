"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Info, Monitor, Smartphone, X } from "lucide-react";
import type { NavGroup } from "@/lib/nav";
import type { RegistryProp } from "@/lib/registry";
import { Copy } from "./copy";
import { CopyPageButton } from "./copy-page";
import { FullPreviewActions } from "./full-preview";
import { CodeDuotoneIcon, DocsIcon, ReplayIcon, SidebarIcon } from "./icons";
import { useStudioSidebar } from "./site-shell";

const RUNNERS = [
  { id: "npm", label: "npm", prefix: "npx" },
  { id: "pnpm", label: "pnpm", prefix: "pnpm dlx" },
  { id: "yarn", label: "yarn", prefix: "yarn dlx" },
  { id: "bun", label: "bun", prefix: "bunx --bun" },
] as const;

type RunnerId = (typeof RUNNERS)[number]["id"];

export type ComponentStudioProps = {
  slug: string;
  title: string;
  description: string;
  categoryName: string;
  categoryHref: string;
  target: string;
  deps: string;
  cliArgs: string;
  filesCount: number;
  prevItem: { slug: string; title: string };
  nextItem: { slug: string; title: string };
  hasFullPreview: boolean;
  note?: ReactNode;
  previewNode: ReactNode;
  usageRaw: string;
  usageCodeNode: ReactNode;
  componentCodeNode: ReactNode;
  primaryFileName: string;
  primaryFileCode: string;
  cssImportSnippet?: string;
  cssFileName?: string;
  props?: RegistryProp[];
  markdownSummary: string;
  aiPrompt: string;
  navGroups: NavGroup[];
};

/** Studio stage + collapsible Docs/Code panel (sidebar is persistently hosted by SiteShell). */
export function ComponentStudio({
  slug,
  title,
  description,
  categoryHref,
  target,
  deps,
  cliArgs,
  filesCount,
  prevItem,
  nextItem,
  hasFullPreview,
  note,
  previewNode,
  usageRaw,
  usageCodeNode,
  componentCodeNode,
  primaryFileName,
  primaryFileCode,
  cssImportSnippet,
  cssFileName,
  props,
  markdownSummary,
  aiPrompt,
}: ComponentStudioProps) {
  const { sidebarOpen, setSidebarOpen, openMobileSidebar } = useStudioSidebar();
  const [docsOpen, setDocsOpen] = useState(true);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [replayKey, setReplayKey] = useState(0);
  const [runner, setRunner] = useState<RunnerId>("npm");
  const pendingScrollRef = useRef<string | null>(null);

  const currentRunner = RUNNERS.find((r) => r.id === runner) ?? RUNNERS[0];
  const cliCommand = `${currentRunner.prefix} shadcn@latest ${cliArgs}`;
  const fullCliCommand = `npx shadcn@latest ${cliArgs}`;

  useEffect(() => {
    if (!docsOpen || !pendingScrollRef.current) return;
    const id = pendingScrollRef.current;
    pendingScrollRef.current = null;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [docsOpen]);

  const openDocsAt = (sectionId?: string) => {
    pendingScrollRef.current = sectionId ?? null;
    setDocsOpen(true);
  };

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-bg text-fg lg:h-full lg:flex-row lg:overflow-hidden">
      {/* Center Interactive Stage */}
      <main className="flex min-w-0 flex-1 flex-col p-2 sm:p-2.5 lg:h-full">
        <div
          data-studio-stage=""
          className="relative flex min-h-[480px] flex-1 items-center justify-center overflow-hidden rounded-2xl border border-line bg-stage"
        >
          {/* Floating Top-Left Pills */}
          <div className="absolute left-3.5 top-3.5 z-20 flex items-center gap-2">
            <button
              type="button"
              aria-label="Open component navigation"
              onClick={openMobileSidebar}
              className="grid size-8 place-items-center rounded-full border border-line bg-surface/90 text-fg shadow-xs backdrop-blur-md transition-colors hover:bg-panel lg:hidden"
            >
              <SidebarIcon className="size-4" />
            </button>

            {!sidebarOpen && (
              <button
                type="button"
                aria-label="Expand sidebar"
                title="Expand sidebar"
                onClick={() => setSidebarOpen(true)}
                className="hidden size-8 place-items-center rounded-full border border-line bg-surface/90 text-fg shadow-xs backdrop-blur-md transition-colors hover:bg-panel lg:grid"
              >
                <SidebarIcon className="size-4" />
              </button>
            )}

            <Link
              href={categoryHref}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-line bg-surface/90 px-3 text-xs font-medium text-fg shadow-xs backdrop-blur-md transition-colors hover:bg-panel"
            >
              <ChevronLeft className="size-3.5" />
              <span>Go back</span>
            </Link>
          </div>

          {/* Floating Top-Right Pills */}
          <div className="absolute right-3.5 top-3.5 z-20 flex items-center gap-1.5">
            {hasFullPreview && (
              <div className="hidden h-8 items-center gap-0.5 rounded-full border border-line bg-surface/90 p-0.5 shadow-xs backdrop-blur-md sm:inline-flex">
                <button
                  type="button"
                  aria-pressed={viewport === "desktop"}
                  onClick={() => setViewport("desktop")}
                  title="Desktop preview"
                  aria-label="Desktop preview"
                  className={`grid size-7 place-items-center rounded-full transition-colors ${
                    viewport === "desktop"
                      ? "bg-panel text-fg"
                      : "text-muted-foreground hover:text-fg"
                  }`}
                >
                  <Monitor className="size-3.5" />
                </button>
                <button
                  type="button"
                  aria-pressed={viewport === "mobile"}
                  onClick={() => setViewport("mobile")}
                  title="Mobile preview"
                  aria-label="Mobile preview"
                  className={`grid size-7 place-items-center rounded-full transition-colors ${
                    viewport === "mobile"
                      ? "bg-panel text-fg"
                      : "text-muted-foreground hover:text-fg"
                  }`}
                >
                  <Smartphone className="size-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              title="Replay preview"
              aria-label="Replay preview"
              className="grid size-8 place-items-center rounded-full border border-line bg-surface/90 text-muted-foreground shadow-xs backdrop-blur-md transition-colors hover:bg-panel hover:text-fg"
            >
              <ReplayIcon className="size-3.5" />
            </button>

            {hasFullPreview && (
              <div className="inline-flex h-8 items-center rounded-full border border-line bg-surface/90 px-0.5 shadow-xs backdrop-blur-md">
                <FullPreviewActions slug={slug} title={title} compact />
              </div>
            )}

            <div className="inline-flex h-8 items-center rounded-full border border-line bg-surface/90 p-0.5 shadow-xs backdrop-blur-md">
              <Link
                href={`/docs/${prevItem.slug}`}
                aria-label={`Previous: ${prevItem.title}`}
                title={`Previous: ${prevItem.title}`}
                className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
              >
                <ChevronLeft className="size-3.5" />
              </Link>
              <Link
                href={`/docs/${nextItem.slug}`}
                aria-label={`Next: ${nextItem.title}`}
                title={`Next: ${nextItem.title}`}
                className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
              >
                <ChevronRight className="size-3.5" />
              </Link>
            </div>

            {!docsOpen && (
              <>
                <button
                  type="button"
                  onClick={() => openDocsAt("studio-code")}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface/90 px-3 text-xs font-medium text-fg shadow-xs backdrop-blur-md transition-colors hover:bg-panel"
                >
                  <CodeDuotoneIcon className="size-3.5" />
                  <span>Code</span>
                </button>
                <button
                  type="button"
                  onClick={() => openDocsAt()}
                  className="btn-primary h-8 px-3.5 text-xs"
                >
                  <DocsIcon className="size-3.5" />
                  <span>Docs</span>
                </button>
              </>
            )}
          </div>

          {/* Interactive Preview Surface */}
          {hasFullPreview ? (
            <div
              key={`${slug}-${replayKey}`}
              className={`flex h-full w-full items-center justify-center ${
                viewport === "mobile" ? "bg-panel/60 p-4 pt-16" : ""
              }`}
            >
              {viewport === "desktop" ? (
                <iframe
                  src={`/preview/${slug}`}
                  title={`${title} live preview`}
                  className="h-full min-h-[520px] w-full border-0 bg-bg"
                />
              ) : (
                <div className="flex h-full max-h-[760px] w-[390px] max-w-full flex-col overflow-hidden rounded-[28px] border border-line bg-bg shadow-2xl">
                  <iframe
                    src={`/preview/${slug}`}
                    title={`${title} mobile preview`}
                    className="h-full w-full flex-1 border-0 bg-bg"
                  />
                </div>
              )}
            </div>
          ) : (
            <div
              key={replayKey}
              className="flex h-full w-full items-center justify-center overflow-auto p-6 pt-16 sm:p-10 sm:pt-16 [&:has([data-lanyard-stage])]:p-0"
            >
              <div className="flex w-full min-w-0 items-center justify-center [&:has([data-lanyard-stage])]:h-full">
                {previewNode}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Right Collapsible Docs & Code Panel */}
      {docsOpen && (
        <aside className="w-full shrink-0 border-t border-line bg-bg lg:h-full lg:w-[400px] lg:overflow-y-auto lg:border-t-0 lg:border-l xl:w-[430px]">
          <div className="space-y-5 p-5 pb-10">
            {/* Header */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h1 className="text-xl font-semibold tracking-tight text-fg">{title}</h1>
                <button
                  type="button"
                  aria-label="Close docs panel"
                  title="Close panel"
                  onClick={() => setDocsOpen(false)}
                  className="hidden size-7 shrink-0 place-items-center rounded-full border border-line bg-panel text-muted-foreground transition-colors hover:border-line-strong hover:text-fg lg:grid"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                {description}
              </p>

              {/* Compact Info / License Box */}
              <div className="space-y-2 rounded-xl border border-line bg-panel/60 p-3 text-xs text-muted-foreground">
                <div className="flex items-center justify-between gap-2">
                  <span>
                    MIT licensed · {filesCount} {filesCount === 1 ? "file" : "files"}
                  </span>
                  <Link
                    href="/legal"
                    className="font-medium text-fg underline underline-offset-4 hover:opacity-80"
                  >
                    Read license
                  </Link>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-2">
                  <code className="truncate font-mono text-[11px] text-fg/85">{target}</code>
                  <CopyPageButton
                    title={title}
                    description={description}
                    cliCommand={fullCliCommand}
                    markdown={markdownSummary}
                    aiPrompt={aiPrompt}
                    registryUrl={`/r/${slug}.json`}
                  />
                </div>
              </div>

              {note && (
                <div className="flex gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-3 text-xs leading-relaxed text-muted-foreground">
                  <Info className="mt-0.5 size-3.5 shrink-0 text-fg" />
                  <div className="min-w-0">{note}</div>
                </div>
              )}
            </div>

            {/* Install CLI */}
            <section className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-medium text-fg">Install via CLI</h2>
                <div role="tablist" aria-label="Package manager" className="flex items-center gap-0.5">
                  {RUNNERS.map((r) => {
                    const active = r.id === runner;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setRunner(r.id)}
                        className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] transition-colors ${
                          active
                            ? "bg-panel font-medium text-fg"
                            : "text-muted-foreground hover:text-fg"
                        }`}
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-panel/50 px-3.5 py-2.5">
                <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-xs whitespace-nowrap">
                  <span className="mr-1.5 select-none text-muted-foreground">$</span>
                  <span className="text-fg">{cliCommand}</span>
                </div>
                <Copy text={cliCommand} iconOnly title={`Copy ${currentRunner.label} command`} />
              </div>

              {deps && (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2">
                  <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[11.5px] whitespace-nowrap text-muted-foreground">
                    <span className="mr-1.5 select-none">$</span>
                    <span>npm install {deps}</span>
                  </div>
                  <Copy text={`npm install ${deps}`} iconOnly title="Copy npm dependencies" />
                </div>
              )}
            </section>

            {/* Usage Snippet */}
            <section className="space-y-2">
              <h2 className="text-xs font-medium text-fg">Usage</h2>
              <div className="overflow-hidden rounded-xl border border-line bg-surface">
                <div className="flex items-center justify-between gap-2 border-b border-line bg-panel/45 px-3.5 py-2">
                  <span className="truncate font-mono text-xs text-muted-foreground">example.tsx</span>
                  <Copy text={usageRaw} iconOnly title="Copy usage example" />
                </div>
                {usageCodeNode}
              </div>
            </section>

            {/* Component Code */}
            <section id="studio-code" className="scroll-mt-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-medium text-fg">Component code</h2>
                {filesCount > 1 && (
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {filesCount} files
                  </span>
                )}
              </div>

              {filesCount === 1 ? (
                <div className="overflow-hidden rounded-xl border border-line bg-surface">
                  <div className="flex items-center justify-between gap-2 border-b border-line bg-panel/45 px-3.5 py-2">
                    <span className="truncate font-mono text-xs text-muted-foreground">
                      {primaryFileName}
                    </span>
                    <Copy text={primaryFileCode} iconOnly title={`Copy ${primaryFileName}`} />
                  </div>
                  {componentCodeNode}
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border border-line bg-surface">
                  {componentCodeNode}
                </div>
              )}

              {cssImportSnippet && cssFileName && (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2">
                  <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[11.5px] whitespace-nowrap text-muted-foreground">
                    <span className="mr-2 text-fg/80">CSS:</span>
                    <span>{cssImportSnippet}</span>
                  </div>
                  <Copy text={cssImportSnippet} iconOnly title={`Copy ${cssFileName} import`} />
                </div>
              )}
            </section>

            {/* Compact Props Reference */}
            {props && props.length > 0 && (
              <section className="space-y-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-medium text-fg">Props</h2>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {props.length}
                  </span>
                </div>
                <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
                  {props.map((p) => (
                    <div key={p.name} className="space-y-1 px-3.5 py-2.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-fg">{p.name}</span>
                        {p.default !== "—" && (
                          <span className="rounded bg-panel px-1.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">
                            {p.default}
                          </span>
                        )}
                      </div>
                      <p className="break-words font-mono text-[11px] text-muted-foreground/90">
                        {p.type}
                      </p>
                      <p className="text-[12px] leading-relaxed text-muted-foreground">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
