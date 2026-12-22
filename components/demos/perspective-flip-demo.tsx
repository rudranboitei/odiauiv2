"use client";

import { PerspectiveFlip } from "@/registry/odiaui/components/text-animations/perspective-flip";

export function PerspectiveFlipDemo() {
  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-5 text-center">
      <PerspectiveFlip
        text="Flip the script"
        className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl"
      />
      <p className="text-sm text-muted-foreground">Hover, tap or click to flip each letter.</p>
    </div>
  );
}
