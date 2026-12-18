"use client";

import { SplitlyLandingTemplate } from "@/registry/odiaui/templates/splitly-landing/page";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function SplitlyTemplateDemo() {
  return (
    <ScaledStagePreview>
      <SplitlyLandingTemplate interactive={false} />
    </ScaledStagePreview>
  );
}
