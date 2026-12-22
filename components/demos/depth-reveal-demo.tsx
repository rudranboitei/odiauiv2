"use client";

import { useState } from "react";
import { DepthReveal } from "@/registry/odiaui/components/text-animations/depth-reveal";
import { ReplayButton } from "./text-animation-replay";

export function DepthRevealDemo() {
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-5 text-center">
      <DepthReveal
        key={run}
        text="Depth you can feel"
        className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl"
      />
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <p className="text-sm text-muted-foreground">Move your pointer across the headline.</p>
        <ReplayButton onClick={() => setRun((r) => r + 1)} />
      </div>
    </div>
  );
}
