"use client";

import { SplitlyHero } from "@/registry/odiaui/blocks/splitly-hero/splitly-hero";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function SplitlyHeroDemo() {
  return (
    <ScaledStagePreview>
      <SplitlyHero />
    </ScaledStagePreview>
  );
}
