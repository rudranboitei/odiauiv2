"use client";

import { Tabs } from "@/registry/odiaui/components/tabs";

const items = [
  {
    value: "overview",
    label: "Overview",
    content: (
      <div className="rounded-xl border border-line bg-surface p-4 text-xs text-muted-foreground">
        Configure workspace tokens, registry endpoints, and Tailwind v4 theme variables.
      </div>
    ),
  },
  {
    value: "activity",
    label: "Activity",
    content: (
      <div className="rounded-xl border border-line bg-surface p-4 text-xs text-muted-foreground">
        3 components installed today · Registry synced in 120ms.
      </div>
    ),
  },
  {
    value: "billing",
    label: "Billing",
    content: (
      <div className="rounded-xl border border-line bg-surface p-4 text-xs text-muted-foreground">
        MIT open source · Zero usage limits or seat fees.
      </div>
    ),
  },
];

export function TabsDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Tabs items={items} variant="pill" />
      <Tabs items={items} variant="underline" />
    </div>
  );
}
