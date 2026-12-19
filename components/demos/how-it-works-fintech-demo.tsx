"use client";

import { HowItWorks } from "@/registry/odiaui/blocks/how-it-works-fintech/how-it-works";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function HowItWorksFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-white">
        <HowItWorks />
      </div>
    </ScaledStagePreview>
  );
}
