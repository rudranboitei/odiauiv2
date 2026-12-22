"use client";

import { useState } from "react";
import { GlyphCascade } from "@/registry/odiaui/components/text-animations/glyph-cascade";
import { ReplayButton } from "./text-animation-replay";

export function GlyphCascadeDemo() {
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-5 text-center">
      <GlyphCascade
        key={run}
        text="Cascade into view"
        className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl"
      />
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <p className="text-sm text-muted-foreground">Letters spring in one after another.</p>
        <ReplayButton onClick={() => setRun((r) => r + 1)} />
      </div>
    </div>
  );
}
