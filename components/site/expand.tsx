"use client";
import { useState } from "react";
import { motion } from "motion/react";

export function Expand({ long, children }: { long: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  if (!long) return <>{children}</>;
  return (
    <div>
      <motion.div initial={false} animate={{ height: open ? "auto" : 288 }} className="relative overflow-hidden">
        {children}
        {!open && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-panel" />}
      </motion.div>
      <button aria-expanded={open} onClick={() => setOpen(!open)} className="w-full border-t border-line py-2 text-xs font-medium">
        {open ? "Show less" : "Show more"}
      </button>
    </div>
  );
}
