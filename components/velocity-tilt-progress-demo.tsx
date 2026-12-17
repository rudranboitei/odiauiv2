"use client";

import * as React from "react";
import { VelocityTiltProgress } from "@/registry/odiaui/velocity-tilt-progress";

export function VelocityTiltProgressDemo() {
  const [value, setValue] = React.useState(42);
  return (
    <div className="w-full max-w-sm space-y-8 px-2">
      <VelocityTiltProgress value={value} variant="tag" label="Progress" />
      <VelocityTiltProgress value={value} variant="slats" label="Progress" />
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full accent-neutral-900 dark:accent-white"
        aria-label="Progress value"
      />
    </div>
  );
}
