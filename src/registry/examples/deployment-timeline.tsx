"use client";
import * as React from "react";
import { DeploymentTimeline, type Deployment } from "@/components/ui/deployment-timeline";

const ago = (ms: number) => new Date(Date.now() - ms).toISOString();

export default function DeploymentTimelineDemo() {
  const [items, setItems] = React.useState<Deployment[]>(() => [
    { id: "d4", message: "feat: add webhook viewer", branch: "main", commit: "9a1c3e7f", author: "priya", environment: "preview", status: "building", startedAt: ago(47000) },
    { id: "d3", message: "fix: cart rounding on discounts", branch: "fix/cart", commit: "e5b7a20c", author: "rahul", environment: "preview", status: "ready", startedAt: ago(3600000), durationMs: 62000 },
    { id: "d2", message: "chore: bump dependencies", branch: "main", commit: "41f9d8b3", author: "ana", environment: "production", status: "ready", startedAt: ago(86400000), durationMs: 71000, current: true },
    { id: "d1", message: "feat: new pricing page", branch: "main", commit: "07c2b9aa", author: "priya", environment: "production", status: "error", startedAt: ago(172800000), durationMs: 38000 },
    { id: "d0", message: "feat: dark mode", branch: "main", commit: "b83e12d0", author: "ana", environment: "production", status: "ready", startedAt: ago(259200000), durationMs: 66000 },
  ]);
  return (
    <DeploymentTimeline
      deployments={items}
      onCancel={(d) => setItems((x) => x.map((i) => (i.id === d.id ? { ...i, status: "canceled" } : i)))}
      onPromote={(d) => setItems((x) => x.map((i) => (i.id === d.id ? { ...i, environment: "production", current: true } : { ...i, current: false })))}
      onRollback={(d) => setItems((x) => x.map((i) => ({ ...i, current: i.id === d.id })))}
    />
  );
}
