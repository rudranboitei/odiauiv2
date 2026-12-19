"use client";

import { useState, type ReactNode } from "react";
import { Copy } from "./copy";

export type CodeFileEntry = {
  name: string;
  code: string;
  node: ReactNode;
};

/** Responsive multi-file code explorer with macOS window bar and architectural hatch frame. */
export function CodeFiles({ files }: { files: CodeFileEntry[] }) {
  const [active, setActive] = useState(0);
  const current = files[active] ?? files[0];
  if (!current) return null;

  return (
    <div className="relative mb-1.5 ml-1 min-w-0">
      <div
        aria-hidden
        className="bg-arch-hatch pointer-events-none absolute -bottom-[4px] -left-[4px] right-[4px] top-[4px] rounded-[10px] border border-line"
      />
      <div className="relative z-[1] min-w-0 overflow-hidden rounded-[10px] border border-line bg-surface text-[13px]">
        {/* Header bar with macOS traffic-light buttons */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-panel/70 px-3.5 py-2">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="inline-flex shrink-0 items-center gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-[#ff5f57] ring-1 ring-black/15 dark:ring-white/10" />
              <span className="size-2.5 rounded-full bg-[#febc2e] ring-1 ring-black/15 dark:ring-white/10" />
              <span className="size-2.5 rounded-full bg-[#28c840] ring-1 ring-black/15 dark:ring-white/10" />
            </span>
            <span className="h-3 w-px shrink-0 bg-line" aria-hidden />

            <div className="relative flex min-w-0 flex-1 items-center sm:hidden">
              <select
                aria-label="Select file"
                value={active}
                onChange={(e) => setActive(Number(e.target.value))}
                className="w-full appearance-none truncate rounded-md border border-line bg-surface py-1 pl-2.5 pr-7 font-mono text-xs text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30"
              >
                {files.map((f, i) => (
                  <option key={f.name} value={i}>
                    {f.name}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className="pointer-events-none absolute right-2 size-3.5 fill-none stroke-muted-foreground"
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4.5 6.5L8 10l3.5-3.5" />
              </svg>
            </div>

            <div className="hidden min-w-0 items-center gap-2 sm:flex">
              <span className="truncate font-mono text-[11.5px] font-medium text-fg">{current.name}</span>
              <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                {active + 1} / {files.length}
              </span>
            </div>
          </div>

          <Copy text={current.code} />
        </div>

        {/* Body: file sidebar on desktop + active file code */}
        <div className="sm:grid sm:grid-cols-[216px_minmax(0,1fr)]">
          <nav
            aria-label="Files"
            className="hidden max-h-[360px] flex-col gap-1 overflow-y-auto border-r border-line bg-panel/40 p-2 sm:flex"
          >
            {files.map((f, i) => {
              const selected = i === active;
              return (
                <button
                  key={f.name}
                  type="button"
                  aria-current={selected ? "true" : undefined}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-left font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30 ${
                    selected
                      ? "border-line bg-surface font-medium text-fg"
                      : "border-transparent text-muted-foreground hover:bg-surface/60 hover:text-fg"
                  }`}
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="size-3.5 shrink-0 fill-none stroke-current opacity-65"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9.5 2H4.5A1.5 1.5 0 003 3.5v9A1.5 1.5 0 004.5 14h7a1.5 1.5 0 001.5-1.5V5.5L9.5 2z" />
                    <path d="M9.5 2v3.5H13" />
                  </svg>
                  <span className="truncate">{f.name}</span>
                </button>
              );
            })}
          </nav>

          <div key={current.name} className="min-w-0">
            {current.node}
          </div>
        </div>
      </div>
    </div>
  );
}
