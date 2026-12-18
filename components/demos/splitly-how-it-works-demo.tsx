"use client";

import { SplitlyHowItWorks } from "@/registry/odiaui/splitly/splitly-how-it-works";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function SplitlyHowItWorksDemo() {
  return (
    <ScaledStagePreview>
      <div className="splitly-surface">
        <SplitlyHowItWorks />
      </div>
    </ScaledStagePreview>
  );
}
