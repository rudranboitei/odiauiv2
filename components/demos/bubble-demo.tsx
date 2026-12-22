"use client";

import { Bubble, BubbleGroup } from "@/registry/odiaui/components/bubble";

export function BubbleDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <BubbleGroup side="end">
        <Bubble>Can you check the build?</Bubble>
        <Bubble>It failed on my machine.</Bubble>
      </BubbleGroup>
      <BubbleGroup>
        <Bubble>Sure, looking now.</Bubble>
        <Bubble>A font request timed out.</Bubble>
      </BubbleGroup>
      <Bubble variant="ghost">Ghost bubbles have no frame, which suits long AI replies.</Bubble>
    </div>
  );
}
