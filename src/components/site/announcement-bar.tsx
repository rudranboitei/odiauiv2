"use client";
import * as React from "react";
import { ArrowRight, Sparkle, Boxes, X } from "lucide-react";

export function AnnouncementBar() {
  const [open, setOpen] = React.useState(true);
  React.useEffect(() => {
    try { if (localStorage.getItem("odiaui:announce") === "closed") setOpen(false); } catch {}
  }, []);
  if (!open) return null;
  return (
    <div className="relative flex h-10 items-center justify-center gap-2.5 border-b bg-muted/40 px-10 text-center text-[13px]">
      <Sparkle className="size-3.5 shrink-0" /> <Boxes className="size-3.5 shrink-0" />
      <p className="truncate">
        <strong className="font-medium">Add odiaui to your AI agent.</strong>{" "}
        <span className="hidden text-muted-foreground sm:inline">It installs blocks and components from a prompt.</span>{" "}
        <a href="/mcp" className="ml-1 inline-flex items-center gap-1 font-medium">Learn more <ArrowRight className="size-3.5" /></a>
      </p>
      <button
        aria-label="Dismiss"
        onClick={() => { setOpen(false); try { localStorage.setItem("odiaui:announce", "closed"); } catch {} }}
        className="absolute right-3 rounded-full p-1 text-muted-foreground hover:text-foreground"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
