"use client";
import { DragToReorder } from "@/components/ui/drag-to-reorder";

const tasks = ["Design the onboarding flow", "Write the migration script", "Review pull requests", "Ship the changelog", "Plan next sprint"];

export default function DragToReorderDemo() {
  return <DragToReorder className="w-full max-w-sm" items={tasks.map((t, i) => ({ id: String(i), content: t }))} />;
}
