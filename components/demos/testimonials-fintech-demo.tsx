"use client";

import { Testimonials } from "@/registry/odiaui/blocks/testimonials-fintech/testimonials";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function TestimonialsFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-white">
        <Testimonials />
      </div>
    </ScaledStagePreview>
  );
}
