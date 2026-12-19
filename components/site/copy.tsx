"use client";
import { useState } from "react";

export function Copy({
  text,
  label = "Copy",
  className = "inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-panel/60 px-2.5 font-mono text-[11px] font-medium text-muted transition-colors hover:border-fg/30 hover:bg-surface hover:text-fg",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [state, setState] = useState<string>();
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("Copied");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setState("Copied");
      } catch {
        setState("Failed");
      }
      document.body.removeChild(ta);
    }
    setTimeout(() => setState(undefined), 1500);
  }
  return (
    <button type="button" onClick={copy} className={className}>
      {state === "Copied" ? (
        <svg aria-hidden viewBox="0 0 16 16" className="size-3 shrink-0 fill-none stroke-emerald-600 dark:stroke-emerald-400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
        </svg>
      ) : (
        <svg aria-hidden viewBox="0 0 16 16" className="size-3 shrink-0 fill-none stroke-current opacity-75" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
          <rect x="5.5" y="5.5" width="7" height="7" rx="1.2" />
          <path d="M3.5 10.5V4a1 1 0 0 1 1-1h6.5" />
        </svg>
      )}
      <span>{state ?? label}</span>
    </button>
  );
}
