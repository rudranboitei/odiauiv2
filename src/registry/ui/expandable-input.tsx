"use client";
import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ExpandableInputProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  /** Width when open, in px. */
  openWidth?: number;
  className?: string;
};

function ExpandableInput({ value, defaultValue = "", onValueChange, onSubmit, placeholder = "Search…", icon, openWidth = 280, className }: ExpandableInputProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const text = value ?? internal;
  const [open, setOpen] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const set = (v: string) => { setInternal(v); onValueChange?.(v); };

  React.useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);

  return (
    <motion.div
      data-slot="expandable-input"
      data-state={open ? "open" : "closed"}
      initial={false}
      animate={{ width: open ? openWidth : 44 }}
      transition={{ type: "spring", stiffness: 420, damping: 36 }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget) && !text) setOpen(false); }}
      className={cn("relative flex h-11 max-w-full items-center overflow-hidden rounded-full border bg-background focus-within:ring-2 focus-within:ring-ring/30", className)}
    >
      <button
        type="button"
        aria-label={open ? "Submit" : "Open search"}
        aria-expanded={open}
        onClick={() => (open && text ? onSubmit?.(text) : setOpen(true))}
        className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
      >
        {icon ?? <Search className="size-[18px]" />}
      </button>
      <input
        ref={inputRef}
        value={text}
        placeholder={placeholder}
        tabIndex={open ? 0 : -1}
        aria-hidden={!open}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onSubmit?.(text);
          if (e.key === "Escape") { if (text) set(""); else { setOpen(false); (e.currentTarget.parentElement?.querySelector("button") as HTMLButtonElement | null)?.focus(); } }
        }}
        className="h-full min-w-0 flex-1 bg-transparent pr-2 text-sm outline-none placeholder:text-muted-foreground"
      />
      <AnimatePresence>
        {open && text && (
          <motion.button
            type="button"
            aria-label="Clear"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => { set(""); inputRef.current?.focus(); }}
            className="mr-2 flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground"
          >
            <X className="size-3.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
export { ExpandableInput };
