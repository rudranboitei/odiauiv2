"use client";

import { AxonAgentsTemplate } from "@/registry/odiaui/templates/axon-agents/page";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function AxonTemplateDemo() {
  return (
    <ScaledStagePreview>
      <AxonAgentsTemplate interactive={false} />
    </ScaledStagePreview>
  );
}
