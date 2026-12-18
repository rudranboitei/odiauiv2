"use client";

import { SplitlyFeatures } from "@/registry/odiaui/blocks/splitly-features/splitly-features";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function SplitlyFeaturesDemo() {
  return (
    <ScaledStagePreview>
      <SplitlyFeatures />
    </ScaledStagePreview>
  );
}
