"use client";
import * as React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/site-ui/tabs";
import { CopyButton } from "./copy-button";

type PM = "bun" | "pnpm" | "npm" | "yarn";

export function InstallTabs({ commands, deps, manual, setup }: { commands: Record<PM, string>; deps: Record<PM, string> | null; manual: React.ReactNode; setup?: React.ReactNode }) {
  const [pm, setPm] = React.useState<PM>("bun");
  React.useEffect(() => {
    try { const s = localStorage.getItem("odiaui:pm") as PM | null; if (s && s in commands) setPm(s); } catch {}
  }, [commands]);
  const choose = (v: PM) => { setPm(v); try { localStorage.setItem("odiaui:pm", v); } catch {} };

  const Cmd = ({ text }: { text: string }) => (
    <div className="flex items-center justify-between gap-3 overflow-hidden rounded-xl border bg-card py-2 pr-2 pl-4">
      <code className="overflow-x-auto font-mono text-[13px] whitespace-nowrap">{text}</code>
      <CopyButton text={text} />
    </div>
  );

  return (
    <Tabs defaultValue="cli" className="gap-4">
      <TabsList><TabsTrigger value="cli">CLI</TabsTrigger><TabsTrigger value="manual">Manual</TabsTrigger></TabsList>
      <TabsContent value="cli" className="grid gap-3">
        {setup}
        <div className="flex gap-1" role="group" aria-label="Package manager">
          {(Object.keys(commands) as PM[]).map((k) => (
            <button key={k} aria-pressed={pm === k} onClick={() => choose(k)} className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${pm === k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{k}</button>
          ))}
        </div>
        <Cmd text={commands[pm]} />
      </TabsContent>
      <TabsContent value="manual" className="grid gap-4">
        {deps && (<><p className="text-sm">1. Install the dependencies.</p><Cmd text={deps[pm]} /></>)}
        <p className="text-sm">{deps ? "2" : "1"}. Copy and paste this file into your project, then fix the import paths.</p>
        {manual}
      </TabsContent>
    </Tabs>
  );
}
