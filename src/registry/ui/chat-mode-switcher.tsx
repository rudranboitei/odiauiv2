"use client";
import * as React from "react";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ChatModeOption<T extends string = string> = { value: T; label: string; icon?: LucideIcon };

type ChatModeSwitcherProps<T extends string = string> = {
  options: ChatModeOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
};

/** A segmented control with a sliding highlight. Arrow keys move between modes. */
function ChatModeSwitcher<T extends string = string>({ options, value, onValueChange, disabled, className }: ChatModeSwitcherProps<T>) {
  const id = React.useId();
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = options.findIndex((o) => o.value === value);
    const next = options[(i + (e.key === "ArrowRight" ? 1 : options.length - 1)) % options.length];
    onValueChange(next.value);
    requestAnimationFrame(() => (e.currentTarget as HTMLElement).querySelector<HTMLElement>('[aria-selected="true"]')?.focus());
  };
  return (
    <div role="tablist" aria-label="Mode" onKeyDown={onKey} className={cn("inline-flex items-center gap-0.5 rounded-full border bg-muted/60 p-1", disabled && "opacity-60", className)}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            role="tab"
            type="button"
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            disabled={disabled}
            onClick={() => onValueChange(o.value)}
            className={cn(
              "relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
              on ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {on && (
              <motion.span layoutId={`mode-${id}`} transition={{ type: "spring", stiffness: 500, damping: 38 }} className="absolute inset-0 rounded-full border bg-background shadow-sm" />
            )}
            <span className="relative flex items-center gap-1.5">{o.icon && <o.icon className="size-3.5" />}{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export { ChatModeSwitcher };
export type { ChatModeSwitcherProps, ChatModeOption };
