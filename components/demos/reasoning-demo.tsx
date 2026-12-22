"use client";

import * as React from "react";
import { Reasoning } from "@/registry/odiaui/components/reasoning";

export function ReasoningDemo() {
  const [run, setRun] = React.useState(0);
  const [streaming, setStreaming] = React.useState(true);

  React.useEffect(() => {
    setStreaming(true);
    const timer = window.setTimeout(() => setStreaming(false), 3000);
    return () => window.clearTimeout(timer);
  }, [run]);

  return (
    <div className="flex min-h-40 w-full max-w-md flex-col gap-3">
      <Reasoning key={run} streaming={streaming} duration={3}>
        The build fails while fetching a font, so the code itself is fine.
      </Reasoning>
      <button type="button" onClick={() => setRun((n) => n + 1)} className="self-start text-sm font-medium underline">
        Replay
      </button>
    </div>
  );
}
