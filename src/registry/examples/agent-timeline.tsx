import { AgentTimeline } from "@/components/ui/agent-timeline";

export default function AgentTimelineDemo() {
  return (
    <AgentTimeline
      steps={[
        { id: "1", kind: "thinking", title: "Plan the migration", status: "done", durationMs: 1800 },
        { id: "2", kind: "tool", tool: "read_file", title: "Read package.json", status: "done", durationMs: 120, input: '{ "path": "package.json" }', output: '{ "name": "odiaui", "next": "15.4.0" }' },
        { id: "3", kind: "tool", tool: "run_command", title: "Upgrade Next.js", status: "done", durationMs: 14300, input: "bun add next@latest", output: "installed next@16.0.1" },
        { id: "4", kind: "tool", tool: "run_command", title: "Run type check", status: "error", durationMs: 5200, input: "bunx tsc --noEmit", output: "src/app/page.tsx(12,3): error TS2322: Type 'string' is not assignable to type 'number'." },
        { id: "5", kind: "tool", tool: "edit_file", title: "Fix the type error", status: "running", input: "src/app/page.tsx" },
        { id: "6", kind: "message", title: "Summarise changes", status: "pending" },
      ]}
    />
  );
}
