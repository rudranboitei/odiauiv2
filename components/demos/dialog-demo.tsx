"use client";

import { useState } from "react";
import { Button } from "@/registry/odiaui/components/button";
import { Dialog } from "@/registry/odiaui/components/dialog";

export function DialogDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-2">
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Publish component"
        description="Push the latest registry bundle to production."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={() => setOpen(false)}>
              Deploy
            </Button>
          </>
        }
      >
        <p className="text-xs leading-relaxed text-muted-foreground">
          All 68 registry items passed TypeScript and unit checks. Deploying updates the public JSON endpoints immediately.
        </p>
      </Dialog>
    </div>
  );
}
