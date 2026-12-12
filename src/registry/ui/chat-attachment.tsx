import * as React from "react";
import { FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ChatAttachment = {
  id: string;
  /** `app` is a connected tool (Linear, Drive…), `file` is an uploaded file. */
  kind: "app" | "file";
  name: string;
  /** Second line: file size, app type, anything short. */
  sub: string;
  /** Accent colour for `app` chips. */
  color?: string;
};

function AppDot({ color, label }: { color?: string; label: string }) {
  return (
    <span className="grid size-6 shrink-0 place-items-center rounded-md text-[11px] font-semibold text-white" style={{ background: color ?? "#71717a" }}>
      {label[0]}
    </span>
  );
}

type ChatAttachmentChipProps = { attachment: ChatAttachment; onRemove?: () => void; className?: string };

/** A compact chip for a file or connected app. Pass `onRemove` to show the remove button. */
function ChatAttachmentChip({ attachment: a, onRemove, className }: ChatAttachmentChipProps) {
  return (
    <div className={cn("group/chip relative flex max-w-60 items-center gap-2.5 rounded-xl border bg-muted/60 px-2.5 py-1.5", className)}>
      {a.kind === "app" ? (
        <AppDot color={a.color} label={a.name} />
      ) : (
        <span className="grid size-6 shrink-0 place-items-center rounded-md bg-background"><FileText className="size-3.5 text-muted-foreground" /></span>
      )}
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-[13px] font-medium">{a.name}</span>
        <span className="block truncate text-xs text-muted-foreground">{a.sub}</span>
      </span>
      {onRemove && (
        <button
          type="button"
          aria-label={`Remove ${a.name}`}
          onClick={onRemove}
          className="absolute -right-1.5 -top-1.5 grid size-4 place-items-center rounded-full border bg-background text-muted-foreground opacity-0 transition-opacity hover:text-foreground focus-visible:opacity-100 group-hover/chip:opacity-100 max-md:opacity-100"
        >
          <X className="size-2.5" />
        </button>
      )}
    </div>
  );
}

export { ChatAttachmentChip };
export type { ChatAttachment, ChatAttachmentChipProps };
