"use client";

import * as React from "react";
import { VelocityTiltProgress } from "@/registry/odiaui/components/velocity-tilt-progress";

export function VelocityTiltProgressDemo() {
  const [value, setValue] = React.useState(35);

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-6">
      <VelocityTiltProgress value={value} onValueChange={setValue} />
      <VelocityTiltProgress
        value={value}
        onValueChange={setValue}
        variant="slats"
      />
      <button
        type="button"
        onClick={() => setValue((v) => (v > 50 ? 15 : 85))}
        className="self-center rounded-full border border-line px-4 py-2 text-sm active:scale-[0.97]"
      >
        Jump
      </button>
    </div>
  );
}
