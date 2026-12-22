"use client";

import * as React from "react";
import { Suggestions } from "@/registry/odiaui/components/suggestion";

export function SuggestionDemo() {
  const [picked, setPicked] = React.useState("");

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Suggestions items={["Explain this code", "Write a test", "Find the bug", "Make it responsive"]} onSelect={setPicked} />
      <p className="text-xs text-muted-foreground" aria-live="polite">{picked ? `Sent: ${picked}` : "Pick a suggestion."}</p>
    </div>
  );
}
