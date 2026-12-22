"use client";

import { Tool } from "@/registry/odiaui/components/tool";

export function ToolDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Tool name="search_files" status="success" input={'{ "query": "font" }'} output="app/layout.tsx" />
      <Tool name="run_tests" status="running" />
      <Tool name="build" status="error" output="Failed to fetch font" />
      <Tool name="delete_branch" status="denied" />
    </div>
  );
}
