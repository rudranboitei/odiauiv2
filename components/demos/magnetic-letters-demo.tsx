"use client";

import { MagneticLetters } from "@/registry/odiaui/components/text-animations/magnetic-letters";

export function MagneticLettersDemo() {
  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-5 text-center">
      <MagneticLetters
        text="Come closer"
        radius={160}
        className="text-5xl font-semibold tracking-[-0.04em] sm:text-6xl"
      />
      <p className="text-sm text-muted-foreground">Move your cursor near the letters.</p>
    </div>
  );
}
