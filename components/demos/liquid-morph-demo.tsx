"use client";

import { LiquidMorph } from "@/registry/odiaui/components/text-animations/liquid-morph";

const WORDS = ["Fluid", "Liquid", "Motion", "Form"];

export function LiquidMorphDemo() {
  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-5 text-center">
      <LiquidMorph
        words={WORDS}
        className="text-5xl font-semibold tracking-[-0.04em] sm:text-6xl"
      />
      <p className="text-sm text-muted-foreground">Words melt into one another.</p>
    </div>
  );
}
