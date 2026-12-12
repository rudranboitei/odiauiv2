"use client";
import * as React from "react";
import { Check, Copy, Eye, EyeOff, KeyRound, Plus, RefreshCw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { HoldToDelete } from "@/components/ui/hold-to-delete";

// Small dialog built on Base UI, kept in this file so the component has no other registry dependency.
const Dialog = BaseDialog.Root;
function DialogContent({ children }: { children: React.ReactNode }) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
      <BaseDialog.Popup className="fixed top-1/2 left-1/2 z-50 grid w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-4 rounded-2xl border bg-background p-6 shadow-xl outline-none transition-all data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
        {children}
        <BaseDialog.Close aria-label="Close" className="absolute top-4 right-4 rounded-full p-1 text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/60"><X className="size-4" /></BaseDialog.Close>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}
const DialogHeader = ({ children }: { children: React.ReactNode }) => <div className="grid gap-1.5">{children}</div>;
const DialogFooter = ({ children }: { children: React.ReactNode }) => <div className="flex justify-end gap-2">{children}</div>;
const DialogTitle = ({ children }: { children: React.ReactNode }) => <BaseDialog.Title className="text-lg font-semibold tracking-tight">{children}</BaseDialog.Title>;
const DialogDescription = ({ children }: { children: React.ReactNode }) => <BaseDialog.Description className="text-sm text-muted-foreground">{children}</BaseDialog.Description>;

type ApiKey = { id: string; name: string; /** Visible start of the key, e.g. "sk_live_a1b2". */ prefix: string; createdAt: string; lastUsedAt?: string; scopes: string[] };

type ApiKeyManagerProps = {
  defaultKeys?: ApiKey[];
  /** Scopes the user can pick from. */
  scopes?: string[];
  /** Create a key on your server and return the full secret. If omitted, a random one is made locally for previews. */
  onCreate?: (input: { name: string; scopes: string[] }) => Promise<{ key: ApiKey; secret: string }>;
  onRotate?: (key: ApiKey) => Promise<{ key: ApiKey; secret: string }>;
  onRevoke?: (key: ApiKey) => void | Promise<void>;
  className?: string;
};

const rand = (n: number) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => b.toString(36).padStart(2, "0")).join("").slice(0, n * 2);
const localCreate = async (name: string, scopes: string[]) => {
  const secret = `sk_live_${rand(24)}`;
  return { secret, key: { id: crypto.randomUUID(), name, prefix: secret.slice(0, 12), createdAt: new Date().toISOString(), scopes } satisfies ApiKey };
};
const when = (iso?: string) => (iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Never");

function ApiKeyManager({ defaultKeys = [], scopes = ["read", "write", "admin"], onCreate, onRotate, onRevoke, className }: ApiKeyManagerProps) {
  const [keys, setKeys] = React.useState(defaultKeys);
  const [creating, setCreating] = React.useState(false);
  const [name, setName] = React.useState("");
  const [picked, setPicked] = React.useState<string[]>([scopes[0]]);
  const [secret, setSecret] = React.useState<{ key: ApiKey; secret: string } | null>(null);
  const [shown, setShown] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [busy, setBusy] = React.useState(false);

  const reveal = (r: { key: ApiKey; secret: string }, replaceId?: string) => {
    setKeys((ks) => (replaceId ? ks.map((k) => (k.id === replaceId ? r.key : k)) : [r.key, ...ks]));
    setSecret(r); setShown(false); setCopied(false);
  };

  const create = async () => {
    if (!name.trim() || !picked.length) return;
    setBusy(true);
    try {
      const r = onCreate ? await onCreate({ name: name.trim(), scopes: picked }) : await localCreate(name.trim(), picked);
      reveal(r); setCreating(false); setName(""); setPicked([scopes[0]]);
    } finally { setBusy(false); }
  };

  const rotate = async (k: ApiKey) => {
    const r = onRotate ? await onRotate(k) : await localCreate(k.name, k.scopes);
    reveal({ ...r, key: { ...r.key, id: k.id } }, k.id);
  };

  const copy = async () => { if (!secret) return; try { await navigator.clipboard.writeText(secret.secret); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };

  return (
    <div data-slot="api-key-manager" className={cn("w-full max-w-2xl rounded-2xl border bg-card", className)}>
      <div className="flex items-center justify-between border-b p-4">
        <div><h3 className="text-base font-semibold tracking-tight">API keys</h3><p className="text-sm text-muted-foreground">Keys can be seen once, when you create them.</p></div>
        <button onClick={() => setCreating(true)} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60"><Plus className="size-4" />New key</button>
      </div>

      {keys.length === 0 ? (
        <div className="grid place-items-center gap-2 p-12 text-center"><KeyRound className="size-6 text-muted-foreground" /><p className="text-sm font-medium">No API keys yet</p><p className="text-sm text-muted-foreground">Create one to start calling the API.</p></div>
      ) : (
        <ul className="divide-y">
          {keys.map((k) => (
            <li key={k.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 p-4">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{k.name}</p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">{k.prefix}{"•".repeat(16)}</p>
                <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">{k.scopes.map((s) => <span key={s} className="rounded-full border px-2 py-px font-mono">{s}</span>)}<span>Created {when(k.createdAt)} · Last used {when(k.lastUsedAt)}</span></p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => rotate(k)} className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/60"><RefreshCw className="size-3.5" />Rotate</button>
                <HoldToDelete label="Hold to revoke" holdingLabel="Revoking…" doneLabel="Revoked" duration={900} className="h-9 min-w-36 px-4 text-[13px]" onConfirm={async () => { await onRevoke?.(k); setTimeout(() => setKeys((ks) => ks.filter((x) => x.id !== k.id)), 450); }} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={creating} onOpenChange={setCreating}>
        <DialogContent>
          <DialogHeader><DialogTitle>Create API key</DialogTitle><DialogDescription>Give it a name you will recognise, then choose what it may do.</DialogDescription></DialogHeader>
          <label className="grid gap-1.5 text-sm font-medium">Name<input autoFocus value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && create()} placeholder="Production server" className="h-10 rounded-lg border bg-background px-3 text-sm font-normal outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30" /></label>
          <fieldset className="grid gap-2"><legend className="mb-1 text-sm font-medium">Permissions</legend>
            <div className="flex flex-wrap gap-2">{scopes.map((s) => { const on = picked.includes(s); return <button key={s} type="button" aria-pressed={on} onClick={() => setPicked((p) => (on ? p.filter((x) => x !== s) : [...p, s]))} className={cn("h-8 rounded-full border px-3.5 font-mono text-xs", on ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")}>{s}</button>; })}</div>
          </fieldset>
          <DialogFooter><button onClick={() => setCreating(false)} className="h-9 rounded-full border px-4 text-sm font-medium hover:bg-muted">Cancel</button><button disabled={!name.trim() || !picked.length || busy} onClick={create} className="h-9 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground disabled:opacity-50">Create key</button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!secret} onOpenChange={(o) => !o && setSecret(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Copy your key now</DialogTitle><DialogDescription>You won&apos;t be able to see it again. Store it somewhere safe.</DialogDescription></DialogHeader>
          <div className="flex items-center gap-1 rounded-xl border bg-muted/40 py-1.5 pr-1.5 pl-3">
            <code className="min-w-0 flex-1 truncate font-mono text-[13px]">{shown ? secret?.secret : `${secret?.secret.slice(0, 12)}${"•".repeat(24)}`}</code>
            <button aria-label={shown ? "Hide key" : "Show key"} onClick={() => setShown((s) => !s)} className="rounded-md p-1.5 text-muted-foreground hover:bg-background">{shown ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
            <button aria-label="Copy key" onClick={copy} className="rounded-md p-1.5 text-muted-foreground hover:bg-background">{copied ? <Check className="size-4" /> : <Copy className="size-4" />}</button>
          </div>
          <DialogFooter><button onClick={() => setSecret(null)} className="h-9 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground">I&apos;ve saved it</button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
export { ApiKeyManager, type ApiKey };
