"use client";
import { useState } from "react";
import { motion } from "motion/react";

export function Expand({ long, children }: { long: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  if (!long) return <>{children}</>;
  return (
    <div>
      <motion.div initial={false} animate={{ height: open ? "auto" : 300 }} className="relative overflow-hidden">
        {children}
        {!open && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface via-surface/85 to-transparent" />}
      </motion.div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-center gap-1.5 border-t border-line bg-panel/85 py-2 font-mono text-[11px] font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:bg-panel hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fg/30 ${
          open ? "sticky bottom-0 z-10" : ""
        }`}
      >
        <span>{open ? "collapse" : "expand full file"}</span>
      </button>
    </div>
  );
}
