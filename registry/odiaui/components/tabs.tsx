"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface TabOption {
  value: string;
  label: string;
  content?: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: "pill" | "underline";
  className?: string;
}

export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  variant = "pill",
  className,
}: TabsProps) {
  const id = React.useId();
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value ?? "");
  const active = value ?? internal;
  const activeItem = items.find((item) => item.value === active) ?? items[0];

  const select = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <div className={cn("w-full", className)}>
      <div
        role="tablist"
        className={cn(
          "inline-flex items-center",
          variant === "pill"
            ? "gap-1 rounded-xl border border-line bg-panel p-1"
            : "gap-4 border-b border-line",
        )}
      >
        {items.map((item) => {
          const isActive = item.value === activeItem?.value;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              disabled={item.disabled}
              aria-selected={isActive}
              onClick={() => select(item.value)}
              className={cn(
                "relative whitespace-nowrap text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30 disabled:pointer-events-none disabled:opacity-40",
                variant === "pill" ? "rounded-lg px-3 py-1.5" : "pb-2.5 pt-1",
                isActive ? "text-fg" : "text-muted-foreground hover:text-fg",
              )}
            >
              {isActive && variant === "pill" && (
                <motion.span
                  layoutId={`tabs-pill-${id}`}
                  transition={{ type: "spring", stiffness: 450, damping: 36 }}
                  className="absolute inset-0 rounded-lg border border-line bg-surface shadow-xs"
                  aria-hidden
                />
              )}
              {isActive && variant === "underline" && (
                <motion.span
                  layoutId={`tabs-line-${id}`}
                  transition={{ type: "spring", stiffness: 450, damping: 36 }}
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-fg"
                  aria-hidden
                />
              )}
              <span className="relative z-[1]">{item.label}</span>
            </button>
          );
        })}
      </div>

      {activeItem?.content && (
        <div role="tabpanel" className="mt-4">
          {activeItem.content}
        </div>
      )}
    </div>
  );
}

export default Tabs;
