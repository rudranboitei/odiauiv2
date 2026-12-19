"use client";

import * as React from "react";
import { HoldToDelete } from "@/registry/odiaui/components/hold-to-delete";

export function HoldToDeleteDemo() {
  const [key, setKey] = React.useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <HoldToDelete
        key={key}
        onConfirm={async () => {
          await new Promise((r) => setTimeout(r, 600));
        }}
        onUndo={async () => {
          setKey((k) => k + 1);
        }}
      />
      <p className="text-xs text-muted-foreground">Press and hold to delete</p>
    </div>
  );
}
