"use client";
import { site } from "@/lib/config";
import { CopyButton } from "@/components/docs/copy-button";

export function InstallHero() {
  const cmd = `bunx --bun shadcn@latest add ${site.origin}/r/button.json`;
  return (
    <div className="mx-auto mt-10 flex max-w-xl items-center justify-between gap-3 overflow-hidden rounded-full border bg-background/90 py-1.5 pr-2 pl-5 backdrop-blur">
      <code className="overflow-x-auto font-mono text-[13px] whitespace-nowrap">{cmd}</code>
      <CopyButton text={cmd} />
    </div>
  );
}
