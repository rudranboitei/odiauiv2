"use client";

import { TeamCarousel } from "@/registry/odiaui/blocks/team-carousel-fintech/team-carousel";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function TeamCarouselFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-white">
        <div className="mx-auto max-w-[1200px]">
          <TeamCarousel />
        </div>
      </div>
    </ScaledStagePreview>
  );
}
