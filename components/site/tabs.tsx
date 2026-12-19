"use client";
import { useState, type ReactNode } from "react";

export function Tabs({
  tabs,
  right,
  className = "mb-4",
}: {
  tabs: { label: string; node: ReactNode }[];
  right?: ReactNode;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  return (
    <div className="min-w-0">
      <div className={`flex flex-wrap items-center justify-between gap-3 ${className}`}>
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-line bg-panel p-1">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`whitespace-nowrap rounded-md px-3 py-1 font-mono text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30 ${
                i === active
                  ? "border border-line bg-surface font-medium text-fg shadow-[0_1px_0_rgba(0,0,0,0.03)]"
                  : "border border-transparent text-muted-foreground hover:text-fg"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
      <div key={tabs[active].label} className="min-w-0">
        {tabs[active].node}
      </div>
    </div>
  );
}
