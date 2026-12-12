"use client";
import * as React from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Thin scrollbars that stay invisible until the scroll area is hovered. */
const scrollbar =
  "[scrollbar-width:thin] [scrollbar-color:transparent_transparent] [&:hover]:[scrollbar-color:var(--border)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar]:bg-transparent [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-transparent [&:hover::-webkit-scrollbar-thumb]:bg-border";

type ChatPopoverProps = {
  /** Render the trigger. Spread nothing: just call `toggle` from your own button. */
  trigger: (state: { open: boolean; toggle: () => void }) => React.ReactNode;
  /** Menu content. Receives `close` so items can dismiss the menu. */
  children: (close: () => void) => React.ReactNode;
  side?: "top" | "bottom";
  align?: "left" | "right";
  className?: string;
};

/**
 * A small, portal-based menu. It flips and clamps to stay on screen, closes on
 * outside click or Escape, returns focus to the trigger, and supports arrow keys.
 */
function ChatPopover({ trigger, children, side = "bottom", align = "left", className }: ChatPopoverProps) {
  const [open, setOpen] = React.useState(false);
  const [pos, setPos] = React.useState({ left: 0, top: 0, ready: false });
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  const place = React.useCallback(() => {
    const anchor = anchorRef.current;
    const menu = menuRef.current;
    if (!anchor) return;
    const r = anchor.getBoundingClientRect();
    const w = menu?.offsetWidth ?? 288;
    const h = menu?.offsetHeight ?? 240;
    const margin = 8;
    const gap = 6;
    let left = align === "right" ? r.right - w : r.left;
    let top = side === "top" ? r.top - h - gap : r.bottom + gap;
    if (top + h > window.innerHeight - margin) top = r.top - h - gap;
    if (top < margin) top = r.bottom + gap;
    left = Math.min(Math.max(margin, left), Math.max(margin, window.innerWidth - w - margin));
    top = Math.min(Math.max(margin, top), Math.max(margin, window.innerHeight - h - margin));
    setPos({ left, top, ready: true });
  }, [side, align]);

  React.useLayoutEffect(() => {
    if (!open) return;
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, place]);

  const close = React.useCallback(() => {
    setOpen(false);
    setPos((p) => ({ ...p, ready: false }));
    anchorRef.current?.querySelector<HTMLElement>("button")?.focus();
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!anchorRef.current?.contains(t) && !menuRef.current?.contains(t)) {
        setOpen(false);
        setPos((p) => ({ ...p, ready: false }));
      }
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open, close]);

  React.useEffect(() => {
    if (open) menuRef.current?.focus({ preventScroll: true });
  }, [open]);

  const onMenuKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Home" && e.key !== "End") return;
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]:not(:disabled)') ?? []);
    if (!items.length) return;
    e.preventDefault();
    const i = items.indexOf(document.activeElement as HTMLElement);
    const next = e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : e.key === "ArrowDown" ? (i + 1) % items.length : (i <= 0 ? items.length : i) - 1;
    items[next]?.focus();
  };

  return (
    <div ref={anchorRef} className="relative">
      {trigger({ open, toggle: () => (open ? close() : setOpen(true)) })}
      {open && typeof document !== "undefined" &&
        createPortal(
          <motion.div
            ref={menuRef}
            role="menu"
            tabIndex={-1}
            onKeyDown={onMenuKey}
            initial={{ opacity: 0, scale: 0.96, y: side === "top" ? 4 : -4 }}
            animate={{ opacity: pos.ready ? 1 : 0, scale: 1, y: 0 }}
            transition={{ duration: 0.12, ease: "easeOut" }}
            style={{ left: pos.left, top: pos.top, visibility: pos.ready ? undefined : "hidden" }}
            className={cn(
              "fixed z-[100] max-h-[calc(100dvh-1rem)] min-w-56 max-w-[calc(100vw-1rem)] overflow-y-auto overscroll-contain rounded-2xl border bg-popover p-1.5 text-popover-foreground shadow-xl outline-none",
              scrollbar,
              className,
            )}
          >
            {children(close)}
          </motion.div>,
          document.body,
        )}
    </div>
  );
}

type ChatMenuItemProps = Omit<React.ComponentProps<"button">, "children"> & {
  icon?: LucideIcon;
  danger?: boolean;
  trailing?: React.ReactNode;
  children: React.ReactNode;
};

function ChatMenuItem({ icon: Icon, children, danger, trailing, className, type = "button", ...props }: ChatMenuItemProps) {
  return (
    <button
      type={type}
      role="menuitem"
      className={cn(
        "flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm outline-none transition-colors hover:bg-accent focus-visible:bg-accent",
        danger && "text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10",
        className,
      )}
      {...props}
    >
      {Icon && <Icon className="size-4 shrink-0 opacity-70" />}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {trailing}
    </button>
  );
}

function ChatMenuLabel({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("px-2.5 pb-1 pt-1.5 text-xs text-muted-foreground", className)} {...props} />;
}

export { ChatPopover, ChatMenuItem, ChatMenuLabel, scrollbar as chatScrollbar };
export type { ChatPopoverProps };
