"use client";
import * as React from "react";
import { Check, Copy, Download, Maximize2, Minimize2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ArtifactVersion = { id: string; label: string; content: string };

type AiArtifactViewerProps = {
  title: string;
  /** "html" renders in a sandboxed iframe; "code" shows source only. */
  type?: "html" | "code";
  language?: string;
  versions: ArtifactVersion[];
  /** Index shown first. Defaults to the latest. */
  defaultVersion?: number;
  className?: string;
};

const EXT: Record<string, string> = { html: "html", tsx: "tsx", ts: "ts", js: "js", jsx: "jsx", css: "css", json: "json", py: "py", md: "md" };

function AiArtifactViewer({ title, type = "html", language = "html", versions, defaultVersion, className }: AiArtifactViewerProps) {
  const [vi, setVi] = React.useState(defaultVersion ?? versions.length - 1);
  const [tab, setTab] = React.useState<"preview" | "code">(type === "html" ? "preview" : "code");
  const [copied, setCopied] = React.useState(false);
  const [full, setFull] = React.useState(false);
  const v = versions[vi];

  React.useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [full]);

  const download = () => {
    const blob = new Blob([v.content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${title.toLowerCase().replace(/\W+/g, "-")}-${v.id}.${EXT[language] ?? "txt"}`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div data-slot="ai-artifact-viewer" className={cn("flex w-full flex-col overflow-hidden rounded-2xl border bg-card", full ? "fixed inset-3 z-[90] shadow-2xl" : "h-[28rem]", className)}>
      <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
        <div className="flex min-w-0 items-center gap-3">
          <p className="truncate text-sm font-medium">{title}</p>
          {versions.length > 1 && (
            <select aria-label="Version" value={vi} onChange={(e) => setVi(Number(e.target.value))} className="h-7 rounded-md border bg-background px-1.5 font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
              {versions.map((x, i) => <option key={x.id} value={i}>{x.label}{i === versions.length - 1 ? " (latest)" : ""}</option>)}
            </select>
          )}
        </div>
        <div className="flex items-center gap-0.5">
          {type === "html" && (
            <div role="tablist" className="mr-1 flex rounded-full border p-0.5 text-xs font-medium">
              {(["preview", "code"] as const).map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn("rounded-full px-3 py-1 capitalize", tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground")}>{t}</button>)}
            </div>
          )}
          <button aria-label="Copy" onClick={async () => { try { await navigator.clipboard.writeText(v.content); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} }} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">{copied ? <Check className="size-4" /> : <Copy className="size-4" />}</button>
          <button aria-label="Download" onClick={download} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"><Download className="size-4" /></button>
          <button aria-label={full ? "Exit full screen" : "Full screen"} onClick={() => setFull((f) => !f)} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">{full ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}</button>
        </div>
      </div>
      <div className="min-h-0 flex-1 bg-background">
        {tab === "preview" && type === "html" ? (
          <iframe key={v.id} title={`${title} preview`} sandbox="allow-scripts" srcDoc={v.content} className="size-full border-0 bg-white" />
        ) : (
          <pre className="size-full overflow-auto p-4 font-mono text-[13px] leading-6"><code>{v.content}</code></pre>
        )}
      </div>
    </div>
  );
}
export { AiArtifactViewer, type ArtifactVersion };
