"use client";

import { GaneshGlassHouseTemplate } from "@/registry/odiaui/templates/ganesh-glass-house/page";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function GaneshGlassHouseTemplateDemo() {
  return (
    <ScaledStagePreview>
      <GaneshGlassHouseTemplate interactive={false} />
    </ScaledStagePreview>
  );
}
