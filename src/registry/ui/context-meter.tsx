"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

type Segment = { id: string; label: string; tokens: number; /** Tailwind bg class */ className: string };

type ContextMeterProps = {
  /** Context window size in tokens. */
  limit: number;
  segments: Segment[];
  model?: string;
  /** Shown as a button once usage passes `warnAt`. */
  onCompact?: () => void;
  /** Fraction (0-1) where the meter turns into a warning. */
  warnAt?: number;
  className?: string;
};

const k = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(n >= 1e4 ? 0 : 1)}k` : String(n));

function ContextMeter({ limit, segments, model, onCompact, warnAt = 0.8, className }: ContextMeterProps) {
  const used = segments.reduce((a, s) => a + s.tokens, 0);
  const pct = Math.min(1, used / limit);
  const [hover, setHover] = React.useState<string | null>(null);
  const warn = pct >= warnAt, full = pct >= 0.97;

  return (
    <div data-slot="context-meter" className={cn("w-full max-w-md rounded-2xl border bg-card p-4", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium">Context{model && <span className="ml-2 font-mono text-xs font-normal text-muted-foreground">{model}</span>}</p>
        <p className={cn("font-mono text-sm tabular-nums", full ? "text-destructive" : warn ? "text-amber-600" : "text-muted-foreground")}>{k(used)} / {k(limit)} <span className="text-xs">({Math.round(pct * 100)}%)</span></p>
      </div>

      <div role="meter" aria-label="Context window used" aria-valuemin={0} aria-valuemax={limit} aria-valuenow={used} aria-valuetext={`${Math.round(pct * 100)}% used`} className="mt-3 flex h-3 w-full gap-px overflow-hidden rounded-full bg-muted">
        {segments.map((s) => (
          <div
            key={s.id}
            onMouseEnter={() => setHover(s.id)}
            onMouseLeave={() => setHover(null)}
            className={cn("h-full transition-all duration-500", s.className, hover && hover !== s.id && "opacity-40")}
            style={{ width: `${(s.tokens / limit) * 100}%` }}
          />
        ))}
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        {segments.map((s) => (
          <li key={s.id} onMouseEnter={() => setHover(s.id)} onMouseLeave={() => setHover(null)} className={cn("flex items-center gap-2 transition-opacity", hover && hover !== s.id && "opacity-50")}>
            <span className={cn("size-2.5 shrink-0 rounded-full", s.className)} />
            <span className="truncate text-muted-foreground">{s.label}</span>
            <span className="ml-auto font-mono text-xs tabular-nums">{k(s.tokens)}</span>
          </li>
        ))}
        <li className="flex items-center gap-2"><span className="size-2.5 shrink-0 rounded-full bg-muted ring-1 ring-border" /><span className="text-muted-foreground">Free</span><span className="ml-auto font-mono text-xs tabular-nums">{k(Math.max(0, limit - used))}</span></li>
      </ul>

      {warn && (
        <div role="status" className={cn("mt-4 flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-sm", full ? "border-destructive/40 bg-destructive/5" : "border-amber-500/40 bg-amber-500/5")}>
          <span>{full ? "Context is full. The next message may be cut off." : "Context is filling up. Older turns will be dropped soon."}</span>
          {onCompact && <button onClick={onCompact} className="h-8 shrink-0 rounded-full bg-primary px-3.5 text-[13px] font-medium text-primary-foreground">Compact</button>}
        </div>
      )}
    </div>
  );
}
export { ContextMeter, type Segment };
