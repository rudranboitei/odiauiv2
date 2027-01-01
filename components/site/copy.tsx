"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { CopyDuotoneIcon, TerminalDuotoneIcon } from "./icons";

export function Copy({
  text,
  label = "Copy",
  title,
  iconOnly = false,
  variant = "default",
  className,
}: {
  text: string;
  label?: string;
  title?: string;
  iconOnly?: boolean;
  variant?: "default" | "ghost" | "cli";
  className?: string;
}) {
  const [state, setState] = useState<"copied" | "failed" | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function copy() {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setState("copied");
      } catch {
        setState("failed");
      }
      document.body.removeChild(ta);
    }
    timerRef.current = setTimeout(() => setState(null), 1600);
  }

  const defaultClass = iconOnly
    ? "inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-panel hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
    : variant === "ghost" || variant === "cli"
      ? "inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-panel hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
      : "inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-panel px-3 text-xs font-medium text-fg transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40";

  const Icon = variant === "cli" ? TerminalDuotoneIcon : CopyDuotoneIcon;

  return (
    <button
      type="button"
      onClick={copy}
      title={title ?? text}
      aria-label={state === "copied" ? `${label} — copied to clipboard` : `${label}: ${text}`}
      className={className ?? defaultClass}
    >
      {state === "copied" ? (
        <Check className="size-3.5 shrink-0 text-emerald-500" />
      ) : (
        <Icon className="size-3.5 shrink-0" />
      )}
      {!iconOnly && (
        <span aria-live="polite">
          {state === "copied" ? "Copied" : state === "failed" ? "Failed" : label}
        </span>
      )}
    </button>
  );
}
