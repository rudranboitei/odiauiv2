"use client";
import * as React from "react";
import { AlertCircle, CheckCircle2, File as FileIcon, RotateCcw, UploadCloud, X } from "lucide-react";
import { cn } from "@/lib/utils";

type UploadStatus = "uploading" | "done" | "error";
type UploadItem = { id: string; file: File; status: UploadStatus; progress: number; error?: string; preview?: string };

type FileUploadProProps = {
  /** e.g. "image/*,.pdf". Empty means any type. */
  accept?: string;
  /** Max size per file in bytes. */
  maxSize?: number;
  maxFiles?: number;
  multiple?: boolean;
  /**
   * Your upload function. Report progress with onProgress(0-100); throw to mark the file as failed.
   * If omitted, a simulated upload runs so the UI can be previewed.
   */
  upload?: (file: File, onProgress: (percent: number) => void, signal: AbortSignal) => Promise<void>;
  onFilesChange?: (files: File[]) => void;
  className?: string;
};

const fmt = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`);

function matches(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean).some((rule) =>
    rule.startsWith(".") ? file.name.toLowerCase().endsWith(rule) : rule.endsWith("/*") ? file.type.startsWith(rule.slice(0, -1)) : file.type === rule,
  );
}

const simulate = (_f: File, onProgress: (p: number) => void, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    let p = 0;
    const id = setInterval(() => {
      p += 6 + Math.random() * 14;
      onProgress(Math.min(100, p));
      if (p >= 100) { clearInterval(id); resolve(); }
    }, 180);
    signal.addEventListener("abort", () => { clearInterval(id); reject(new DOMException("Aborted", "AbortError")); });
  });

function FileUploadPro({ accept, maxSize = 10 * 1024 * 1024, maxFiles = 6, multiple = true, upload = simulate, onFilesChange, className }: FileUploadProProps) {
  const [items, setItems] = React.useState<UploadItem[]>([]);
  const [over, setOver] = React.useState(false);
  const input = React.useRef<HTMLInputElement>(null);
  const aborts = React.useRef(new Map<string, AbortController>());
  const patch = (id: string, p: Partial<UploadItem>) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, ...p } : x)));

  const start = React.useCallback(async (it: UploadItem) => {
    const ac = new AbortController();
    aborts.current.set(it.id, ac);
    patch(it.id, { status: "uploading", progress: 0, error: undefined });
    try {
      await upload(it.file, (p) => patch(it.id, { progress: p }), ac.signal);
      patch(it.id, { status: "done", progress: 100 });
    } catch (e) {
      if ((e as Error).name !== "AbortError") patch(it.id, { status: "error", error: (e as Error).message || "Upload failed" });
    } finally { aborts.current.delete(it.id); }
  }, [upload]);

  const add = (list: FileList | File[]) => {
    const incoming = Array.from(list);
    const room = Math.max(0, maxFiles - items.length);
    const next: UploadItem[] = incoming.slice(0, multiple ? room : 1).map((file) => {
      const id = `${file.name}-${file.size}-${crypto.randomUUID()}`;
      const preview = file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined;
      if (!matches(file, accept)) return { id, file, status: "error", progress: 0, error: "File type not allowed", preview };
      if (file.size > maxSize) return { id, file, status: "error", progress: 0, error: `Larger than ${fmt(maxSize)}`, preview };
      return { id, file, status: "uploading", progress: 0, preview };
    });
    if (!multiple) setItems([]);
    setItems((xs) => (multiple ? [...xs, ...next] : next));
    next.filter((n) => n.status === "uploading").forEach(start);
  };

  const remove = (id: string) => {
    aborts.current.get(id)?.abort();
    setItems((xs) => { const t = xs.find((x) => x.id === id); if (t?.preview) URL.revokeObjectURL(t.preview); return xs.filter((x) => x.id !== id); });
  };

  React.useEffect(() => { onFilesChange?.(items.filter((i) => i.status === "done").map((i) => i.file)); }, [items, onFilesChange]);
  React.useEffect(() => () => { aborts.current.forEach((a) => a.abort()); }, []);

  return (
    <div data-slot="file-upload-pro" className={cn("grid w-full gap-3", className)}>
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload files. Drop files here or press Enter to browse."
        onClick={() => input.current?.click()}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.current?.click(); } }}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}
        className={cn("flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed px-6 py-10 text-center outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60", over ? "border-primary bg-muted" : "hover:bg-muted/50")}
      >
        <span className={cn("flex size-11 items-center justify-center rounded-full border bg-background transition-transform", over && "scale-110")}><UploadCloud className="size-5" /></span>
        <p className="text-sm font-medium">{over ? "Drop to upload" : "Drag files here, or click to browse"}</p>
        <p className="text-xs text-muted-foreground">{accept ? accept.replaceAll(",", ", ") : "Any file"} · up to {fmt(maxSize)}{multiple ? ` · ${maxFiles} files` : ""}</p>
        <input ref={input} type="file" hidden multiple={multiple} accept={accept} onChange={(e) => { if (e.target.files) add(e.target.files); e.target.value = ""; }} />
      </div>

      {items.length > 0 && (
        <ul className="grid gap-2" aria-live="polite">
          {items.map((it) => (
            <li key={it.id} className="flex items-center gap-3 rounded-xl border p-2.5">
              <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted">
                {it.preview ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={it.preview} alt="" className="size-full object-cover" /> : <FileIcon className="size-4 text-muted-foreground" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2"><p className="truncate text-sm font-medium">{it.file.name}</p><span className="shrink-0 font-mono text-[11px] text-muted-foreground">{fmt(it.file.size)}</span></div>
                {it.status === "error" ? (
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-destructive"><AlertCircle className="size-3" />{it.error}</p>
                ) : (
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={Math.round(it.progress)} aria-valuemin={0} aria-valuemax={100}>
                    <div className={cn("h-full rounded-full transition-[width] duration-200", it.status === "done" ? "bg-emerald-500" : "bg-primary")} style={{ width: `${it.progress}%` }} />
                  </div>
                )}
              </div>
              {it.status === "done" && <CheckCircle2 className="size-4 shrink-0 text-emerald-600" aria-label="Uploaded" />}
              {it.status === "error" && matches(it.file, accept) && it.file.size <= maxSize && (
                <button aria-label={`Retry ${it.file.name}`} onClick={() => start(it)} className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"><RotateCcw className="size-4" /></button>
              )}
              <button aria-label={`Remove ${it.file.name}`} onClick={() => remove(it.id)} className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"><X className="size-4" /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export { FileUploadPro };
