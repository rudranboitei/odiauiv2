"use client";

import { SplitlyHero } from "@/registry/odiaui/splitly/splitly-hero";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function SplitlyHeroDemo() {
  return (
    <ScaledStagePreview>
      <div className="splitly-surface">
        <SplitlyHero />
      </div>
    </ScaledStagePreview>
  );
}
