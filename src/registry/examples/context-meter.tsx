"use client";
import * as React from "react";
import { ContextMeter } from "@/components/ui/context-meter";

export default function ContextMeterDemo() {
  const [messages, setMessages] = React.useState(96000);
  return (
    <div className="grid w-full max-w-md gap-3">
      <ContextMeter
        model="claude-sonnet-5-5"
        limit={200000}
        onCompact={() => setMessages(18000)}
        segments={[
          { id: "sys", label: "System prompt", tokens: 4200, className: "bg-sky-500" },
          { id: "tools", label: "Tools", tokens: 11800, className: "bg-violet-500" },
          { id: "files", label: "Files", tokens: 52000, className: "bg-amber-500" },
          { id: "msg", label: "Messages", tokens: messages, className: "bg-emerald-500" },
        ]}
      />
      <input type="range" min={10000} max={140000} step={2000} value={messages} onChange={(e) => setMessages(Number(e.target.value))} aria-label="Simulated message tokens" className="accent-[var(--primary)]" />
    </div>
  );
}
