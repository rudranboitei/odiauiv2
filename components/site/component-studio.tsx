"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { NavGroup } from "@/lib/nav";
import type { RegistryProp } from "@/lib/registry";
import { Copy } from "./copy";
import { CopyPageButton } from "./copy-page";
import { FullPreviewActions } from "./full-preview";
import {
  CheckDuotoneIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  CodeDuotoneIcon,
  DesktopDuotoneIcon,
  InfoDuotoneIcon,
  MobileDuotoneIcon,
  PanelExpandIcon,
  ReplayIcon,
  SidebarIcon,
  TerminalDuotoneIcon,
} from "./icons";
import { useStudioSidebar } from "./site-shell";

const RUNNERS = [
  { id: "npm", label: "npm", prefix: "npx" },
  { id: "pnpm", label: "pnpm", prefix: "pnpm dlx" },
  { id: "bun", label: "bun", prefix: "bunx --bun" },
] as const;

type RunnerId = (typeof RUNNERS)[number]["id"];
type PanelTab = "code" | "usage" | "props";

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

/** Preview-first Studio: huge seamless preview stage by default, clean Code drawer on demand. */
export function ComponentStudio({
  slug,
  title,
  description,
  categoryHref,
  target,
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
  // Default to full seamless preview focus — open Code/Docs drawer on demand.
  const [docsOpen, setDocsOpen] = useState(false);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [replayKey, setReplayKey] = useState(0);
  const [runner, setRunner] = useState<RunnerId>("npm");
  const [panelTab, setPanelTab] = useState<PanelTab>("code");
  const [cliCopied, setCliCopied] = useState(false);

  const currentRunner = RUNNERS.find((r) => r.id === runner) ?? RUNNERS[0];
  const cliCommand = `${currentRunner.prefix} shadcn@latest ${cliArgs}`;
  const fullCliCommand = `npx shadcn@latest ${cliArgs}`;
  const hasProps = Boolean(props && props.length > 0);

  const tabs: { id: PanelTab; label: string }[] = [
    { id: "code", label: "Code" },
    { id: "usage", label: "Usage" },
    ...(hasProps ? [{ id: "props" as const, label: `Props (${props!.length})` }] : []),
  ];

  const copyCliQuick = async () => {
    try {
      await navigator.clipboard.writeText(fullCliCommand);
      setCliCopied(true);
      setTimeout(() => setCliCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-bg text-fg lg:h-full lg:flex-row lg:overflow-hidden">
      {/* Main Full-Width Preview Column */}
      <main className="flex min-w-0 flex-1 flex-col lg:h-full">
        {/* Ultra-slim Non-Overlapping Toolbar */}
        <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-line/70 bg-bg px-3">
          <div className="flex min-w-0 items-center gap-1.5">
            <button
              type="button"
              aria-label="Open component navigation"
              onClick={openMobileSidebar}
              className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-fg transition-colors hover:bg-panel lg:hidden"
            >
              <SidebarIcon className="size-4" />
            </button>

            {!sidebarOpen && (
              <button
                type="button"
                aria-label="Expand sidebar"
                title="Expand sidebar"
                onClick={() => setSidebarOpen(true)}
                className="hidden size-8 shrink-0 place-items-center rounded-full bg-surface text-fg transition-colors hover:bg-panel lg:grid"
              >
                <PanelExpandIcon className="size-4" />
              </button>
            )}

            <Link
              href={categoryHref}
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-surface px-3 text-xs font-medium text-fg transition-colors hover:bg-panel"
            >
              <ChevronLeftIcon className="size-3.5" />
              <span className="hidden sm:inline">Back</span>
            </Link>

            <h1 className="ml-1 truncate text-[13px] font-semibold tracking-tight text-fg">
              {title}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {hasFullPreview && (
              <div className="hidden h-8 items-center gap-0.5 rounded-full bg-surface p-0.5 sm:inline-flex">
                <button
                  type="button"
                  aria-pressed={viewport === "desktop"}
                  onClick={() => setViewport("desktop")}
                  title="Desktop preview"
                  aria-label="Desktop preview"
                  className={`grid size-7 place-items-center rounded-full transition-colors ${
                    viewport === "desktop"
                      ? "bg-white text-fg shadow-xs dark:bg-[#222938]"
                      : "text-muted-foreground hover:text-fg"
                  }`}
                >
                  <DesktopDuotoneIcon className="size-3.5" />
                </button>
                <button
                  type="button"
                  aria-pressed={viewport === "mobile"}
                  onClick={() => setViewport("mobile")}
                  title="Mobile preview"
                  aria-label="Mobile preview"
                  className={`grid size-7 place-items-center rounded-full transition-colors ${
                    viewport === "mobile"
                      ? "bg-white text-fg shadow-xs dark:bg-[#222938]"
                      : "text-muted-foreground hover:text-fg"
                  }`}
                >
                  <MobileDuotoneIcon className="size-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              title="Replay preview"
              aria-label="Replay preview"
              className="grid size-8 place-items-center rounded-full bg-surface text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
            >
              <ReplayIcon className="size-3.5" />
            </button>

            {hasFullPreview && (
              <div className="inline-flex h-8 items-center rounded-full bg-surface px-0.5">
                <FullPreviewActions slug={slug} title={title} compact />
              </div>
            )}

            <div className="hidden h-8 items-center gap-0.5 rounded-full bg-surface p-0.5 sm:inline-flex">
              <Link
                href={`/docs/${prevItem.slug}`}
                aria-label={`Previous: ${prevItem.title}`}
                title={`Previous: ${prevItem.title}`}
                className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-white hover:text-fg dark:hover:bg-[#222938]"
              >
                <ChevronLeftIcon className="size-3.5" />
              </Link>
              <Link
                href={`/docs/${nextItem.slug}`}
                aria-label={`Next: ${nextItem.title}`}
                title={`Next: ${nextItem.title}`}
                className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-white hover:text-fg dark:hover:bg-[#222938]"
              >
                <ChevronRightIcon className="size-3.5" />
              </Link>
            </div>

            <button
              type="button"
              onClick={copyCliQuick}
              title="Copy shadcn CLI command"
              className="hidden h-8 items-center gap-1.5 rounded-full bg-surface px-3 text-xs font-medium text-fg transition-colors hover:bg-panel md:inline-flex"
            >
              {cliCopied ? (
                <CheckDuotoneIcon className="size-3.5 text-accent" />
              ) : (
                <TerminalDuotoneIcon className="size-3.5 text-muted-foreground" />
              )}
              <span>{cliCopied ? "Copied CLI" : "Copy CLI"}</span>
            </button>

            <button
              type="button"
              aria-pressed={docsOpen}
              onClick={() => setDocsOpen((v) => !v)}
              className={
                docsOpen
                  ? "btn-secondary h-8 px-3.5 text-xs"
                  : "btn-primary h-8 px-3.5 text-xs"
              }
            >
              <CodeDuotoneIcon className="size-3.5" />
              <span>{docsOpen ? "Hide code" : "Code"}</span>
            </button>
          </div>
        </div>

        {/* Seamless Full-Focus Live Preview Stage */}
        <div className="min-h-0 flex-1 bg-surface/55 p-1.5 sm:p-2">
          <div
            data-studio-stage=""
            className="relative flex h-full min-h-[520px] w-full items-center justify-center overflow-hidden rounded-[20px] bg-bg"
          >
            {hasFullPreview ? (
              <div
                key={`${slug}-${replayKey}`}
                className={`flex h-full w-full items-center justify-center ${
                  viewport === "mobile" ? "bg-surface p-4" : ""
                }`}
              >
                {viewport === "desktop" ? (
                  <iframe
                    src={`/preview/${slug}`}
                    title={`${title} live preview`}
                    className="h-full min-h-[540px] w-full border-0 bg-bg"
                  />
                ) : (
                  <div className="floating-card flex h-full max-h-[780px] w-[390px] max-w-full flex-col overflow-hidden rounded-[28px]">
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
                className="flex h-full w-full items-center justify-center overflow-auto p-4 sm:p-8 [&:has([data-lanyard-stage])]:p-0"
              >
                <div className="flex w-full min-w-0 items-center justify-center [&:has([data-lanyard-stage])]:h-full">
                  {previewNode}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Optional On-Demand Code & Docs Drawer */}
      {docsOpen && (
        <aside className="flex w-full shrink-0 flex-col border-t border-line/70 bg-bg lg:h-full lg:w-[380px] lg:border-t-0 lg:border-l">
          <div className="shrink-0 space-y-3 border-b border-line/70 p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[12.5px] leading-relaxed text-muted-foreground">{description}</p>
              <button
                type="button"
                aria-label="Close code panel"
                onClick={() => setDocsOpen(false)}
                className="grid size-7 shrink-0 place-items-center rounded-full bg-surface text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
              >
                <CloseIcon className="size-3.5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-muted-foreground">Install</span>
                <div className="inline-flex items-center gap-0.5 rounded-full bg-surface p-0.5">
                  {RUNNERS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRunner(r.id)}
                      className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] transition-all ${
                        runner === r.id
                          ? "bg-white font-medium text-fg shadow-xs dark:bg-[#222938]"
                          : "text-muted-foreground hover:text-fg"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-surface px-3 py-2">
                <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[11px] whitespace-nowrap">
                  <span className="mr-1.5 select-none text-accent">$</span>
                  <span className="text-fg">{cliCommand}</span>
                </div>
                <Copy text={cliCommand} iconOnly title={`Copy ${currentRunner.label} command`} />
              </div>
            </div>

            {note && (
              <div className="flex gap-2 rounded-xl bg-[#e8f2fc] px-3 py-2 text-[11px] leading-relaxed text-[#145f9a] dark:bg-sky-500/10 dark:text-sky-200">
                <InfoDuotoneIcon className="mt-0.5 size-3.5 shrink-0" />
                <div className="min-w-0">{note}</div>
              </div>
            )}

            <div className="flex items-center gap-1 rounded-full bg-surface p-1">
              {tabs.map((tab) => {
                const active = panelTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPanelTab(tab.id)}
                    className={`relative h-7 flex-1 rounded-full px-2.5 text-xs font-medium transition-colors ${
                      active ? "text-fg" : "text-muted-foreground hover:text-fg"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="studio-panel-tab"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-white shadow-xs dark:bg-[#222938]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {panelTab === "code" && (
              <div className="space-y-2.5">
                {filesCount === 1 ? (
                  <div className="overflow-hidden rounded-xl bg-surface">
                    <div className="flex items-center justify-between gap-2 px-3.5 py-2">
                      <span className="truncate font-mono text-[11px] text-muted-foreground">
                        {primaryFileName}
                      </span>
                      <Copy text={primaryFileCode} iconOnly title={`Copy ${primaryFileName}`} />
                    </div>
                    <div className="border-t border-line">{componentCodeNode}</div>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl bg-surface">{componentCodeNode}</div>
                )}

                {cssImportSnippet && cssFileName && (
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-surface px-3.5 py-2">
                    <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[10.5px] whitespace-nowrap text-muted-foreground">
                      <span className="mr-1.5 font-medium text-fg">CSS</span>
                      <span>{cssImportSnippet}</span>
                    </div>
                    <Copy text={cssImportSnippet} iconOnly title={`Copy ${cssFileName} import`} />
                  </div>
                )}
              </div>
            )}

            {panelTab === "usage" && (
              <div className="overflow-hidden rounded-xl bg-surface">
                <div className="flex items-center justify-between gap-2 px-3.5 py-2">
                  <span className="truncate font-mono text-[11px] text-muted-foreground">
                    example.tsx
                  </span>
                  <Copy text={usageRaw} iconOnly title="Copy usage example" />
                </div>
                <div className="border-t border-line">{usageCodeNode}</div>
              </div>
            )}

            {panelTab === "props" && props && (
              <div className="divide-y divide-line overflow-hidden rounded-xl bg-surface">
                {props.map((p) => (
                  <div key={p.name} className="space-y-1 px-3.5 py-2.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono font-semibold text-fg">{p.name}</span>
                      {p.default !== "—" && (
                        <span className="rounded-full bg-bg px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {p.default}
                        </span>
                      )}
                    </div>
                    <p className="break-words font-mono text-[10.5px] text-accent">{p.type}</p>
                    <p className="text-[11.5px] leading-relaxed text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-line/70 px-4 py-2.5">
            <code className="truncate font-mono text-[10.5px] text-muted-foreground">{target}</code>
            <CopyPageButton
              title={title}
              description={description}
              cliCommand={fullCliCommand}
              markdown={markdownSummary}
              aiPrompt={aiPrompt}
              registryUrl={`/r/${slug}.json`}
            />
          </div>
        </aside>
      )}
    </div>
  );
}
