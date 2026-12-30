"use client";

import { Button } from "@/registry/odiaui/components/button";
import { Toaster, toast } from "@/registry/odiaui/components/toast";

export function ToastDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <Button
        variant="secondary"
        onClick={() =>
          toast({
            title: "Copied to clipboard",
            description: "npx shadcn@latest add https://odiaui.xyz/r/toast.json",
          })
        }
      >
        Default toast
      </Button>
      <Button
        onClick={() =>
          toast({
            title: "Component installed",
            description: "Added registry files into components/ui/toast.tsx",
            variant: "success",
          })
        }
      >
        Success
      </Button>
      <Button
        variant="destructive"
        onClick={() =>
          toast({
            title: "Build failed",
            description: "Check your Tailwind CSS v4 configuration.",
            variant: "destructive",
          })
        }
      >
        Error
      </Button>
      <Toaster />
    </div>
  );
}
