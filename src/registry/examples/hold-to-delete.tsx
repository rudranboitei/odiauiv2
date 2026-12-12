"use client";
import * as React from "react";
import { HoldToDelete } from "@/components/ui/hold-to-delete";

export default function HoldToDeleteDemo() {
  const [count, setCount] = React.useState(0);
  return (
    <div className="grid justify-items-center gap-3">
      <HoldToDelete label="Hold to delete project" onConfirm={() => setCount((c) => c + 1)} />
      <p className="text-xs text-muted-foreground" aria-live="polite">{count ? `Confirmed ${count} time${count > 1 ? "s" : ""}. Release and try again.` : "Press and hold for 1.2 seconds."}</p>
    </div>
  );
}
