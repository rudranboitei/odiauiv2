"use client";

import { Marker } from "@/registry/odiaui/components/marker";

export function MarkerDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Marker variant="divider">Today</Marker>
      <Marker>Switched to branch main</Marker>
      <Marker variant="card" loading>Running tests…</Marker>
    </div>
  );
}
