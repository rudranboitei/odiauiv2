"use client";

import { useState } from "react";
import { PixelDissolve } from "@/registry/odiaui/components/text-animations/pixel-dissolve";
import { ReplayButton } from "./text-animation-replay";

export function PixelDissolveDemo() {
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-5 text-center">
      <PixelDissolve
        key={run}
        text="Dissolve"
        className="font-mono text-5xl font-bold tracking-[-0.02em] sm:text-6xl"
      />
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <p className="text-sm text-muted-foreground">Pixels scatter and reassemble.</p>
        <ReplayButton onClick={() => setRun((r) => r + 1)} />
      </div>
    </div>
  );
}
