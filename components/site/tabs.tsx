"use client";
import { useState, type ReactNode } from "react";

export function Tabs({ tabs, right, className = "mb-3" }: { tabs: { label: string; node: ReactNode }[]; right?: ReactNode; className?: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className={`flex gap-4 ${className}`}>
        {tabs.map((t, i) => (
          <button key={t.label} aria-pressed={i === active} onClick={() => setActive(i)}
            className={i === active ? "text-fg" : "text-muted"}>{t.label}</button>
        ))}
        <span className="ml-auto">{right}</span>
      </div>
      <div key={tabs[active].label}>{tabs[active].node}</div>
    </div>
  );
}
