"use client";

import * as React from "react";
import { PromptInput, type PromptAttachment } from "@/registry/odiaui/components/prompt-input";

export function PromptInputDemo() {
  const [files, setFiles] = React.useState<PromptAttachment[]>([]);
  const [streaming, setStreaming] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const stop = () => {
    window.clearTimeout(timer.current);
    setStreaming(false);
  };

  return (
    <PromptInput
      className="max-w-xl"
      attachments={files}
      onAddFiles={(added) =>
        setFiles((list) => [...list, ...added.map((f) => ({ id: crypto.randomUUID(), name: f.name, size: f.size }))])
      }
      onRemoveAttachment={(id) => setFiles((list) => list.filter((f) => f.id !== id))}
      streaming={streaming}
      onStop={stop}
      onSend={() => {
        setFiles([]);
        setStreaming(true);
        timer.current = window.setTimeout(() => setStreaming(false), 3000);
      }}
    />
  );
}
