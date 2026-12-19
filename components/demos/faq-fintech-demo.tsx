"use client";

import { Faq } from "@/registry/odiaui/blocks/faq-fintech/faq";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function FaqFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-[#f8f9f6]">
        <Faq />
      </div>
    </ScaledStagePreview>
  );
}
