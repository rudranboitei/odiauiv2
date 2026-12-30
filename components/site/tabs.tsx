"use client";

import { useState } from "react";
import { Grid2x2 } from "lucide-react";
import { CodeDuotoneIcon, EyeDuotoneIcon, ReplayIcon } from "./icons";

export function Tabs({
  tabs,
  right,
  className = "mb-4",
}: {
  tabs: { label: string; node: React.ReactNode }[];
  right?: React.ReactNode;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  return (
    <div className="min-w-0">
      <div className={`flex flex-wrap items-center justify-between gap-3 ${className}`}>
        <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-line bg-panel p-1">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`whitespace-nowrap rounded-full px-3.5 py-1 text-xs font-medium capitalize transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${
                i === active
                  ? "bg-surface text-fg shadow-xs"
                  : "text-muted-foreground hover:text-fg"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
      <div key={tabs[active].label} className="min-w-0">
        {tabs[active].node}
      </div>
    </div>
  );
}

/** Unified Preview / Code showcase frame with live animation replay and canvas toggle. */
export function ShowcasePanel({
  preview,
  code,
  codeCount,
  right,
}: {
  preview: React.ReactNode;
  code: React.ReactNode;
  codeCount?: number;
  right?: React.ReactNode;
}) {
  const [mode, setMode] = useState<"preview" | "code">("preview");
  const [replayKey, setReplayKey] = useState(0);
  const [plainStage, setPlainStage] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            aria-pressed={mode === "preview"}
            onClick={() => setMode("preview")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              mode === "preview"
                ? "bg-panel text-fg"
                : "text-muted-foreground hover:text-fg"
            }`}
          >
            <EyeDuotoneIcon className="size-3.5" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === "code"}
            onClick={() => setMode("code")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              mode === "code"
                ? "bg-panel text-fg"
                : "text-muted-foreground hover:text-fg"
            }`}
          >
            <CodeDuotoneIcon className="size-3.5" />
            <span>Code</span>
            {typeof codeCount === "number" && codeCount > 1 && (
              <span className="font-mono text-[10px] text-muted-foreground">({codeCount})</span>
            )}
          </button>
        </div>

        <div className="inline-flex items-center gap-1">
          {mode === "preview" && (
            <>
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                title="Replay preview"
                aria-label="Replay preview"
                className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
              >
                <ReplayIcon className="size-3.5" />
              </button>
              <button
                type="button"
                aria-pressed={!plainStage}
                onClick={() => setPlainStage((v) => !v)}
                title={plainStage ? "Show dot grid" : "Plain canvas"}
                aria-label={plainStage ? "Show dot grid" : "Use plain canvas"}
                className={`grid size-7 place-items-center rounded-full transition-colors ${
                  !plainStage ? "bg-panel text-fg" : "text-muted-foreground hover:bg-panel hover:text-fg"
                }`}
              >
                <Grid2x2 className="size-3.5 opacity-80" />
              </button>
            </>
          )}

          {right && (
            <>
              {mode === "preview" && <span aria-hidden className="mx-1 h-4 w-px bg-line" />}
              <div className="inline-flex items-center">{right}</div>
            </>
          )}
        </div>
      </div>

      {mode === "preview" ? (
        <div
          key={replayKey}
          className={plainStage ? "[&_.bg-stage-canvas]:!bg-none [&_.bg-stage-canvas]:!bg-stage" : ""}
        >
          {preview}
        </div>
      ) : (
        <div className="min-w-0">{code}</div>
      )}
    </div>
  );
}
