"use client";

import { FintechLandingTemplate } from "@/registry/odiaui/templates/fintech-landing/page";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function FintechTemplateDemo() {
  return (
    <ScaledStagePreview>
      <FintechLandingTemplate interactive={false} />
    </ScaledStagePreview>
  );
}
