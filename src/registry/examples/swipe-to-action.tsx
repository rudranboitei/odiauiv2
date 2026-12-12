"use client";
import * as React from "react";
import { Archive, Trash2 } from "lucide-react";
import { SwipeToAction } from "@/components/ui/swipe-to-action";

const initial = [
  { id: "1", from: "Priya Nair", subject: "Q4 roadmap review", time: "9:41" },
  { id: "2", from: "Stripe", subject: "Your payout is on the way", time: "8:12" },
  { id: "3", from: "Rahul Das", subject: "Lunch on Friday?", time: "Yesterday" },
];

export default function SwipeToActionDemo() {
  const [rows, setRows] = React.useState(initial);
  const drop = (id: string) => setRows((r) => r.filter((x) => x.id !== id));
  return (
    <div className="grid w-full max-w-sm gap-2">
      {rows.map((r) => (
        <SwipeToAction
          key={r.id}
          leftAction={{ label: "Archive", icon: <Archive className="size-4" />, onAction: () => drop(r.id) }}
          rightAction={{ label: "Delete", icon: <Trash2 className="size-4" />, onAction: () => drop(r.id) }}
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0"><p className="truncate text-sm font-medium">{r.from}</p><p className="truncate text-sm text-muted-foreground">{r.subject}</p></div>
            <span className="shrink-0 font-mono text-xs text-muted-foreground">{r.time}</span>
          </div>
        </SwipeToAction>
      ))}
      {rows.length === 0 && <button onClick={() => setRows(initial)} className="rounded-xl border border-dashed py-8 text-sm text-muted-foreground">Inbox zero. Reset</button>}
      <p className="text-center text-xs text-muted-foreground">Swipe a row either way. Keyboard: focus it, then use the arrow keys.</p>
    </div>
  );
}
