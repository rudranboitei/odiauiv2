"use client";

import { SplitlyFaq } from "@/registry/odiaui/splitly/splitly-faq";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function SplitlyFaqDemo() {
  return (
    <ScaledStagePreview>
      <div className="splitly-surface">
        <SplitlyFaq />
      </div>
    </ScaledStagePreview>
  );
}
