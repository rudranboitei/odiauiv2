"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { NavGroup } from "@/lib/nav";
import { SidebarIcon } from "./icons";
import { useStudioSidebar } from "./site-shell";

/** Studio stage wrapper for Installation and Legal pages sharing the persistent SiteShell StudioSidebar. */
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
    <main className="flex min-w-0 flex-1 flex-col p-2 sm:p-2.5 lg:h-full">
      <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-stage">
        {/* Floating Top-Left Pills */}
        <div className="sticky top-0 z-20 flex items-center gap-2 px-4 pt-3.5 pb-2">
          <button
            type="button"
            aria-label="Open library navigation"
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
            href={backHref}
            className="inline-flex h-8 items-center gap-1 rounded-full border border-line bg-surface/90 px-3 text-xs font-medium text-fg shadow-xs backdrop-blur-md transition-colors hover:bg-panel"
          >
            <ChevronLeft className="size-3.5" />
            <span>{backLabel}</span>
          </Link>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 pb-14 pt-4 sm:px-10">
          <div className="mx-auto max-w-[760px]">{children}</div>
        </div>
      </div>
    </main>
  );
}
