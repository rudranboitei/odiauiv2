"use client";

import { BeforeAfterSlider } from "@/registry/odiaui/components/before-after-slider";

const before = "https://picsum.photos/seed/ridge/900/675?grayscale";
const after = "https://picsum.photos/seed/ridge/900/675";

export function BeforeAfterSliderDemo() {
  return (
    <BeforeAfterSlider
      before={before}
      after={after}
      className="max-w-[560px] rounded-2xl aspect-[4/3]"
    />
  );
}
