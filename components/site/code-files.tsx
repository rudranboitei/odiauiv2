"use client";

import { useState, type ReactNode } from "react";
import { FileCode2, ChevronDown } from "lucide-react";
import { Copy } from "./copy";

export type CodeFileEntry = {
  name: string;
  code: string;
  node: ReactNode;
};

/** Multi-file code explorer with crisp file sidebar (or compact selector) and integrated copy action. */
export function CodeFiles({
  files,
  embedded = false,
  compact = false,
}: {
  files: CodeFileEntry[];
  embedded?: boolean;
  compact?: boolean;
}) {
  const [active, setActive] = useState(0);
  const current = files[active] ?? files[0];
  if (!current) return null;

  return (
    <div
      className={`min-w-0 overflow-hidden bg-surface text-[13px] ${
        embedded ? "" : "rounded-xl border border-line"
      }`}
    >
      {/* File bar */}
      <div className="flex items-center justify-between gap-2.5 border-b border-line bg-panel/45 px-3 py-2">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <div className={`relative flex min-w-0 flex-1 items-center ${compact ? "" : "sm:hidden"}`}>
            <details className="group/files relative w-full">
              <summary className="flex h-10 cursor-pointer list-none items-center justify-between gap-2 rounded-full border border-line bg-bg px-4 font-mono text-xs text-fg">
                <span className="truncate">{files[active]?.name}</span>
                <ChevronDown className="size-4 shrink-0 text-muted-foreground group-open/files:rotate-180" />
              </summary>
              <div className="absolute inset-x-0 top-12 z-30 max-h-64 overflow-y-auto rounded-2xl border border-line bg-bg p-1.5 shadow-xl">
                {files.map((f, i) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={(e) => {
                      setActive(i);
                      e.currentTarget.closest("details")?.removeAttribute("open");
                    }}
                    className={`block h-10 w-full truncate rounded-xl px-3 text-left font-mono text-xs ${i === active ? "bg-accent-soft text-accent-ink" : "text-fg hover:bg-surface"}`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </details>
          </div>

          {!compact && (
            <div className="hidden min-w-0 items-center gap-2 sm:flex">
              <FileCode2 className="size-3.5 shrink-0 text-muted-foreground" />
              <span className="truncate font-mono text-xs font-medium text-fg">{current.name}</span>
              <span className="rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
                {active + 1} / {files.length}
              </span>
            </div>
          )}
        </div>

        <Copy text={current.code} iconOnly={compact} />
      </div>

      {/* Body: file sidebar on desktop (unless compact) + active file code */}
      <div className={compact ? "" : "sm:grid sm:grid-cols-[216px_minmax(0,1fr)]"}>
        {!compact && (
          <nav
            aria-label="Files"
            className="hidden max-h-[380px] flex-col gap-0.5 overflow-y-auto border-r border-line bg-bg/40 p-2 sm:flex"
          >
            {files.map((f, i) => {
              const selected = i === active;
              return (
                <button
                  key={f.name}
                  type="button"
                  aria-current={selected ? "true" : undefined}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30 ${
                    selected
                      ? "bg-panel font-medium text-fg"
                      : "text-muted-foreground hover:bg-panel/50 hover:text-fg"
                  }`}
                >
                  <FileCode2 className="size-3.5 shrink-0 opacity-65" />
                  <span className="truncate">{f.name}</span>
                </button>
              );
            })}
          </nav>
        )}

        <div key={current.name} className="min-w-0">
          {current.node}
        </div>
      </div>
    </div>
  );
}
