"use client";
import * as React from "react";
import { ArrowRight } from "lucide-react";

function fmt(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(s / 3600)).padStart(2, "0");
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const sec = String(s % 60).padStart(2, "0");
  return `${h}:${m}:${sec}`;
}

export function PromoBar({ endsAt, label = "Get Pro — Save 33%", href = "/pricing" }: { endsAt: string; label?: string; href?: string }) {
  const valid = Boolean(endsAt) && !Number.isNaN(new Date(endsAt).getTime());
  const [left, setLeft] = React.useState<number | null>(null);
  React.useEffect(() => {
    if (!valid) return;
    const end = new Date(endsAt).getTime();
    const tick = () => setLeft(end - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt, valid]);
  if (!valid || (left !== null && left <= 0)) return null;
  return (
    <a href={href} className="fixed inset-x-0 bottom-0 z-40 flex h-11 items-center justify-center gap-2 border-t bg-background/90 text-[13px] backdrop-blur">
      <span className="font-medium">{label}</span>
      <span className="text-muted-foreground">·</span>
      <span className="text-muted-foreground">Ends in <span className="font-mono tabular-nums">{left === null ? "--:--:--" : fmt(left)}</span></span>
      <ArrowRight className="size-3.5 text-muted-foreground" />
    </a>
  );
}
