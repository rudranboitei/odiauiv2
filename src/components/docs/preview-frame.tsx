"use client";
import * as React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/site-ui/tabs";
import { Maximize2, Monitor, RefreshCw, Smartphone, Tablet } from "lucide-react";

const sizes = { desktop: "100%", tablet: "768px", mobile: "390px" } as const;

export function PreviewFrame({ name, code, children }: { name: string; code: React.ReactNode; children: React.ReactNode }) {
  const [size, setSize] = React.useState<keyof typeof sizes>("desktop");
  const [nonce, setNonce] = React.useState(0);
  const Btn = ({ k, Icon, label }: { k: keyof typeof sizes; Icon: typeof Monitor; label: string }) => (
    <button aria-label={label} aria-pressed={size === k} onClick={() => setSize(k)} className={`rounded-md p-1.5 transition-colors ${size === k ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
      <Icon className="size-4" />
    </button>
  );
  return (
    <Tabs defaultValue="preview" className="gap-0 overflow-hidden rounded-xl border">
      <div className="flex items-center justify-between border-b bg-background pr-2">
        <TabsList className="border-b-0">
          <TabsTrigger value="preview" className="px-4">Preview</TabsTrigger>
          <TabsTrigger value="code" className="px-4">Code</TabsTrigger>
        </TabsList>
        <div className="flex items-center gap-0.5">
          <span className="hidden items-center sm:flex"><Btn k="desktop" Icon={Monitor} label="Desktop" /><Btn k="tablet" Icon={Tablet} label="Tablet" /><Btn k="mobile" Icon={Smartphone} label="Mobile" /></span>
          <button aria-label="Refresh preview" onClick={() => setNonce((n) => n + 1)} className="rounded-md p-1.5 text-muted-foreground hover:text-foreground"><RefreshCw className="size-4" /></button>
          <a aria-label="Open in new tab" href={`/view/${name}`} target="_blank" rel="noreferrer" className="rounded-md p-1.5 text-muted-foreground hover:text-foreground"><Maximize2 className="size-4" /></a>
        </div>
      </div>
      <TabsContent value="preview" className="bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="flex min-h-72 justify-center overflow-x-auto p-6 sm:p-10">
          <div key={nonce} style={{ width: sizes[size], maxWidth: "100%" }} className="flex items-center justify-center transition-[width] duration-300">{children}</div>
        </div>
      </TabsContent>
      <TabsContent value="code">{code}</TabsContent>
    </Tabs>
  );
}
