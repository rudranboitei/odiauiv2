"use client";

import { useState, type ReactNode } from "react";
import { Copy } from "./copy";

export type CodeFileEntry = {
  name: string;
  code: string;
  node: ReactNode;
};

/** Responsive multi-file code explorer: vertical file tree on desktop, native file picker on mobile. */
export function CodeFiles({ files }: { files: CodeFileEntry[] }) {
  const [active, setActive] = useState(0);
  const current = files[active] ?? files[0];
  if (!current) return null;

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-panel text-[13px]">
      {/* Header bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line bg-bg/60 px-3 py-2">
        <div className="relative flex min-w-0 flex-1 items-center sm:hidden">
          <select
            aria-label="Select file"
            value={active}
            onChange={(e) => setActive(Number(e.target.value))}
            className="w-full appearance-none truncate rounded-lg border border-line bg-panel py-1.5 pl-2.5 pr-7 font-mono text-xs text-fg focus:outline-none"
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
            className="pointer-events-none absolute right-2 size-3.5 fill-none stroke-muted"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4.5 6.5L8 10l3.5-3.5" />
          </svg>
        </div>

        <div className="hidden min-w-0 items-center gap-2 sm:flex">
          <span className="truncate font-mono text-xs text-fg">{current.name}</span>
          <span className="text-[11px] text-muted">{files.length} files</span>
        </div>

        <Copy
          text={current.code}
          className="shrink-0 rounded-full border border-line bg-bg px-3 py-1 text-xs text-fg"
        />
      </div>

      {/* Body: file sidebar on desktop + active file code */}
      <div className="sm:grid sm:grid-cols-[172px_minmax(0,1fr)]">
        <nav
          aria-label="Files"
          className="hidden max-h-[340px] flex-col gap-0.5 overflow-y-auto border-r border-line bg-bg/35 p-2 sm:flex"
        >
          {files.map((f, i) => {
            const selected = i === active;
            return (
              <button
                key={f.name}
                type="button"
                aria-current={selected ? "true" : undefined}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                  selected
                    ? "bg-panel font-medium text-fg ring-1 ring-line"
                    : "text-muted hover:bg-bg/60 hover:text-fg"
                }`}
              >
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="size-3.5 shrink-0 fill-none stroke-current opacity-70"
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
  );
}
