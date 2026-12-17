"use client";
import { useState, type ReactNode } from "react";

export function Tabs({ tabs, right, className = "mb-3" }: { tabs: { label: string; node: ReactNode }[]; right?: ReactNode; className?: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="min-w-0">
      <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}>
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`whitespace-nowrap ${i === active ? "text-fg" : "text-muted hover:text-fg"}`}
          >
            {t.label}
          </button>
        ))}
        {right && <span className="ml-auto shrink-0">{right}</span>}
      </div>
      <div key={tabs[active].label} className="min-w-0">{tabs[active].node}</div>
    </div>
  );
}
