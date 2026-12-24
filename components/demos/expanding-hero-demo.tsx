"use client";

import { useEffect, useState } from "react";
import { ExpandingHero } from "@/registry/odiaui/blocks/expanding-hero/expanding-hero";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function ExpandingHeroDemo() {
  const [run, setRun] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setRun((r) => r + 1), 6000);
    return () => clearInterval(id);
  }, []);
  return (
    <ScaledStagePreview>
      <ExpandingHero key={run} className="!h-[720px] !min-h-0" />
    </ScaledStagePreview>
  );
}
