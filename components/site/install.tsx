"use client";

import { useState } from "react";
import Link from "next/link";
import { Copy } from "./copy";

type Runner = {
  id: "npm" | "pnpm" | "yarn" | "bun";
  label: string;
  prefix: string;
};

const RUNNERS: Runner[] = [
  { id: "npm", label: "npm", prefix: "npx" },
  { id: "pnpm", label: "pnpm", prefix: "pnpm dlx" },
  { id: "yarn", label: "yarn", prefix: "yarn dlx" },
  { id: "bun", label: "bun", prefix: "bunx --bun" },
];

function RunnerIcon({ id }: { id: Runner["id"] }) {
  switch (id) {
    case "npm":
      return (
        <span className="grid size-4 place-items-center rounded-[3px] bg-[#CB3837] text-[8px] font-bold leading-none text-white">
          n
        </span>
      );
    case "pnpm":
      return (
        <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 shrink-0">
          <rect x="2" y="2" width="3.5" height="3.5" rx="0.5" fill="#F9AD00" />
          <rect x="6.25" y="2" width="3.5" height="3.5" rx="0.5" fill="#F9AD00" />
          <rect x="10.5" y="2" width="3.5" height="3.5" rx="0.5" fill="#F9AD00" />
          <rect x="6.25" y="6.25" width="3.5" height="3.5" rx="0.5" fill="#F9AD00" />
          <rect x="10.5" y="6.25" width="3.5" height="3.5" rx="0.5" fill="#4E4E4E" />
          <rect x="2" y="10.5" width="3.5" height="3.5" rx="0.5" fill="#4E4E4E" />
          <rect x="6.25" y="10.5" width="3.5" height="3.5" rx="0.5" fill="#4E4E4E" />
          <rect x="10.5" y="10.5" width="3.5" height="3.5" rx="0.5" fill="#4E4E4E" />
        </svg>
      );
    case "yarn":
      return (
        <span className="grid size-4 place-items-center rounded-full bg-[#2C8EBB] text-[8px] font-bold leading-none text-white">
          Y
        </span>
      );
    case "bun":
      return (
        <span className="grid size-4 place-items-center rounded-full bg-[#FBF0DF] text-[9px] font-bold leading-none text-[#14110F]">
          b
        </span>
      );
  }
}

/** Package manager CLI install bar matching the reference design. */
export function Command({
  args,
  helperText,
  helperHref,
  helperLinkLabel,
}: {
  args: string;
  helperText?: string;
  helperHref?: string;
  helperLinkLabel?: string;
}) {
  const [active, setActive] = useState<Runner["id"]>("npm");
  const current = RUNNERS.find((r) => r.id === active) ?? RUNNERS[0];
  const command = `${current.prefix} shadcn@latest ${args}`;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-panel/45 px-3 py-2">
        <div role="tablist" aria-label="Package manager" className="flex items-center gap-1">
          {RUNNERS.map((runner) => {
            const selected = runner.id === active;
            return (
              <button
                key={runner.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(runner.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  selected
                    ? "border-line-strong bg-surface text-fg shadow-xs"
                    : "border-transparent text-muted-foreground hover:text-fg"
                }`}
              >
                <RunnerIcon id={runner.id} />
                <span>{runner.label}</span>
              </button>
            );
          })}
        </div>

        {(helperText || helperHref) && (
          <div className="hidden items-center gap-1.5 pr-1 text-xs text-muted-foreground sm:flex">
            {helperText && <span>{helperText}</span>}
            {helperHref && helperLinkLabel && (
              <Link href={helperHref} className="font-medium text-fg underline underline-offset-4 hover:opacity-80">
                {helperLinkLabel}
              </Link>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 bg-bg/40 px-4 py-3">
        <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[13px] whitespace-nowrap">
          <span className="mr-2 select-none text-muted-foreground">$</span>
          <span className="text-fg">{command}</span>
        </div>
        <Copy text={command} iconOnly title={`Copy ${current.label} command`} />
      </div>
    </div>
  );
}
