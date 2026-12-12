"use client";
import { ApprovalGate } from "@/components/ui/approval-gate";

export default function ApprovalGateDemo() {
  return (
    <ApprovalGate
      risk="high"
      action="Run a command that deletes files outside the project"
      detail="rm -rf ./dist ../shared/cache"
      effects={["Removes 2 directories (about 340 MB)", "Cannot be undone from the agent", "Touches ../shared, which is outside this repo"]}
    />
  );
}
