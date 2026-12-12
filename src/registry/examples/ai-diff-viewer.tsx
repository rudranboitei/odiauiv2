"use client";
import * as React from "react";
import { AiDiffViewer } from "@/components/ui/ai-diff-viewer";

const before = `import { useState } from "react";

export function Counter() {
  const [n, setN] = useState(0);
  return (
    <button onClick={() => setN(n + 1)}>
      Clicked {n} times
    </button>
  );
}
`;
const after = `import { useState } from "react";

export function Counter({ step = 1 }: { step?: number }) {
  const [n, setN] = useState(0);
  const label = n === 1 ? "time" : "times";
  return (
    <button onClick={() => setN(n + step)}>
      Clicked {n} {label}
    </button>
  );
}
`;

export default function AiDiffViewerDemo() {
  const [result, setResult] = React.useState(after);
  return (
    <div className="grid w-full gap-3">
      <AiDiffViewer before={before} after={after} filename="Counter.tsx" onResultChange={setResult} />
      <p className="text-xs text-muted-foreground">Resulting file: {result.split("\n").length} lines. Hover a change to accept or reject it.</p>
    </div>
  );
}
