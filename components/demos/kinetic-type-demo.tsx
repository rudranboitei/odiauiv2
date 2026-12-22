"use client";

import { KineticType } from "@/registry/odiaui/components/text-animations/kinetic-type";

export function KineticTypeDemo() {
  return (
    <div className="flex w-full max-w-[620px] flex-col items-center gap-5">
      <KineticType
        text="KINETIC TYPE"
        className="w-full text-4xl font-semibold uppercase tracking-[-0.03em] sm:text-5xl"
        speed={80}
      />
      <p className="text-center text-sm text-muted-foreground">Drag to fling the marquee.</p>
    </div>
  );
}
