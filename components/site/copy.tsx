"use client";
import { useEffect, useRef, useState } from "react";

export function Copy({
  text,
  label = "Copy",
  title,
  className = "inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-line bg-panel/60 px-2 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:border-fg/30 hover:bg-surface hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30 sm:px-2.5",
}: {
  text: string;
  label?: string;
  title?: string;
  className?: string;
}) {
  const [state, setState] = useState<string>();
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
    timerRef.current = setTimeout(() => setState(undefined), 1500);
  }
  return (
    <button
      type="button"
      onClick={copy}
      title={title ?? text}
      aria-label={state === "Copied" ? `${label} — copied to clipboard` : `${label}: ${text}`}
      className={className}
    >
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
      <span aria-live="polite">{state ?? label}</span>
    </button>
  );
}
