"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function Expand({ long, children }: { long: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  if (!long) return <>{children}</>;
  return (
    <div>
      <div className={`relative overflow-hidden transition-[max-height] duration-300 ${open ? "max-h-none" : "max-h-[340px]"}`}>
        {children}
        {!open && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface via-surface/85 to-transparent" />
        )}
      </div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-center gap-1.5 border-t border-line bg-panel/60 py-2 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:bg-panel hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fg/30 ${
          open ? "sticky bottom-0 z-10" : ""
        }`}
      >
        {open ? (
          <>
            <ChevronUp className="size-3.5" />
            <span>Collapse code</span>
          </>
        ) : (
          <>
            <ChevronDown className="size-3.5" />
            <span>Expand full file</span>
          </>
        )}
      </button>
    </div>
  );
}
