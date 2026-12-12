import { CopyButton } from "./copy-button";

/** Server-highlighted code with a header and copy button. */
export function CodeView({ html, code, title }: { html: string; code: string; title?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      {title && (
        <div className="flex items-center justify-between border-b px-4 py-2">
          <span className="font-mono text-xs text-muted-foreground">{title}</span>
          <CopyButton text={code} />
        </div>
      )}
      <div className="shiki-wrap max-h-[28rem] overflow-auto text-[13px] leading-6 [&_pre]:!bg-transparent [&_pre]:p-4" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
