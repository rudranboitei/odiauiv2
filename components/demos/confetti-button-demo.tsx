"use client";

import { ConfettiButton } from "@/registry/odiaui/components/confetti-button";

export function ConfettiButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ConfettiButton>Celebrate</ConfettiButton>
      <ConfettiButton effect="burst" variant="secondary">
        Like
      </ConfettiButton>
      <ConfettiButton effect="cannons" size="lg">
        Order placed
      </ConfettiButton>
      <ConfettiButton effect="rain" variant="secondary">
        Welcome
      </ConfettiButton>
      <ConfettiButton
        confetti={{ count: 320, colors: ["#f59e0b", "#fbbf24", "#fb923c"] }}
      >
        Odia gold
      </ConfettiButton>
    </div>
  );
}
