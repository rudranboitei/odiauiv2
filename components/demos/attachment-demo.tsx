"use client";

import * as React from "react";
import { AnimatePresence } from "motion/react";
import { Attachment, type AttachmentStatus } from "@/registry/odiaui/components/attachment";

type DemoFile = { name: string; size: number; status: AttachmentStatus; progress?: number };

const initial: DemoFile[] = [
  { name: "release-notes.pdf", size: 254000, status: "done" },
  { name: "screen-recording.mp4", size: 8400000, status: "uploading", progress: 62 },
  { name: "dataset.csv", size: 120000, status: "error" },
];

export function AttachmentDemo() {
  const [files, setFiles] = React.useState(initial);

  return (
    <div className="flex w-full flex-wrap justify-center gap-2">
      <AnimatePresence>
        {files.map((file) => (
          <Attachment key={file.name} {...file} onRemove={() => setFiles((list) => list.filter((f) => f !== file))} />
        ))}
      </AnimatePresence>
      {files.length === 0 && (
        <button type="button" onClick={() => setFiles(initial)} className="text-sm font-medium underline">
          Reset
        </button>
      )}
    </div>
  );
}
