"use client";

import { useState } from "react";
import { LineCascade } from "@/registry/odiaui/components/text-animations/line-cascade";
import { ReplayButton } from "./text-animation-replay";

export function LineCascadeDemo() {
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full max-w-[540px] flex-col items-center gap-5 text-center">
      <LineCascade
        key={run}
        text="Every line rises into place, one after another."
        className="text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl"
      />
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <p className="text-sm text-muted-foreground">Measured lines reveal with a mask.</p>
        <ReplayButton onClick={() => setRun((r) => r + 1)} />
      </div>
    </div>
  );
}
