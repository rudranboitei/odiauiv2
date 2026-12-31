"use client";

import { LanyardIdCard } from "@/registry/odiaui/components/lanyard-id-card";

export function LanyardIdCardDemo() {
  return (
    <div
      data-lanyard-stage=""
      className="mx-auto w-full min-w-0 max-w-full [[data-catalog-card]_&]:h-full"
    >
      <LanyardIdCard className="[[data-catalog-card]_&]:!h-full [[data-catalog-card]_&]:!max-h-none [[data-catalog-card]_&]:rounded-xl [[data-studio-stage]_&]:!h-[min(78dvh,700px)]" />
    </div>
  );
}
