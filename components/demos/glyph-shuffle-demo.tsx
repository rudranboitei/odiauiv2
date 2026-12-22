"use client";

import { useState } from "react";
import { GlyphShuffle } from "@/registry/odiaui/components/text-animations/glyph-shuffle";
import { ReplayButton } from "./text-animation-replay";

export function GlyphShuffleDemo() {
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-5 text-center">
      <GlyphShuffle
        key={run}
        text="SIGNAL ACQUIRED"
        className="font-mono text-3xl font-semibold tracking-[0.18em] sm:text-4xl"
      />
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <p className="text-sm text-muted-foreground">Scrambled glyphs settle into place.</p>
        <ReplayButton onClick={() => setRun((r) => r + 1)} />
      </div>
    </div>
  );
}
