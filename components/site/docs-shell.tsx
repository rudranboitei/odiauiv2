"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import type { NavGroup } from "@/lib/nav";
import { ChevronLeftIcon, PanelExpandIcon, SidebarIcon } from "./icons";
import { useStudioSidebar } from "./site-shell";

/** Clean Docs wrapper with single non-duplicate sidebar control & dedicated header bar. */
export function DocsShell({
  backHref = "/components",
  backLabel = "Components",
  children,
}: {
  navGroups?: NavGroup[];
  backHref?: string;
  backLabel?: string;
  children: ReactNode;
}) {
  const { sidebarOpen, setSidebarOpen, openMobileSidebar } = useStudioSidebar();

  return (
    <main className="flex min-w-0 flex-1 flex-col bg-bg lg:h-full">
      {/* Dedicated Top Bar */}
      <div className="flex h-13 shrink-0 items-center justify-between gap-2 border-b border-line/70 bg-bg px-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open library navigation"
            onClick={openMobileSidebar}
            className="grid size-8 place-items-center rounded-full bg-surface text-fg transition-colors hover:bg-panel lg:hidden"
          >
            <SidebarIcon className="size-4" />
          </button>

          {!sidebarOpen && (
            <button
              type="button"
              aria-label="Expand sidebar"
              title="Expand sidebar"
              onClick={() => setSidebarOpen(true)}
              className="hidden size-8 place-items-center rounded-full bg-surface text-fg transition-colors hover:bg-panel lg:grid"
            >
              <PanelExpandIcon className="size-4" />
            </button>
          )}

          <Link
            href={backHref}
            className="inline-flex h-8 items-center gap-1 rounded-full bg-surface px-3 text-xs font-medium text-fg transition-colors hover:bg-panel"
          >
            <ChevronLeftIcon className="size-3.5" />
            <span>{backLabel}</span>
          </Link>
        </div>
      </div>

      {/* Generous Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-[920px]">{children}</div>
      </div>
    </main>
  );
}
