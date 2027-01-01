"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { highlight } from "./highlight";
import {
  CheckDuotoneIcon,
  CodeDuotoneIcon,
  CopyDuotoneIcon,
  LayersDuotoneIcon,
  TerminalDuotoneIcon,
} from "./icons";

type ModeId = "cli" | "tsx" | "manual";
type RunnerId = "npx" | "pnpm" | "bun";

const MODES: { id: ModeId; label: string; Icon: typeof TerminalDuotoneIcon }[] = [
  { id: "cli", label: "CLI", Icon: TerminalDuotoneIcon },
  { id: "tsx", label: "Usage", Icon: CodeDuotoneIcon },
  { id: "manual", label: "Structure", Icon: LayersDuotoneIcon },
];

const RUNNERS: { id: RunnerId; label: string; prefix: string }[] = [
  { id: "npx", label: "npm", prefix: "npx" },
  { id: "pnpm", label: "pnpm", prefix: "pnpm dlx" },
  { id: "bun", label: "bun", prefix: "bunx --bun" },
];

const TSX_SNIPPET = `import { MagneticLetters } from "@/components/ui/magnetic-letters"

export function HeroHeading() {
  return (
    <MagneticLetters
      text="Come closer"
      radius={160}
      className="text-5xl font-bold tracking-tight"
    />
  )
}`;

const STRUCTURE_ITEMS = [
  { path: "components/ui/magnetic-letters.tsx", note: "Interactive source file" },
  { path: "components/ui/hold-to-delete.tsx", note: "Deliberate action button" },
  { path: "components/ui/lanyard-id-card.tsx", note: "Physics 3D badge" },
  { path: "components/ui/invoice-printer.tsx", note: "Paper feed receipt UI" },
];

/** Animated pill switcher + clean browser showcase using custom duotone icons. */
export function HowItWorksShowcase() {
  const [mode, setMode] = useState<ModeId>("cli");
  const [runner, setRunner] = useState<RunnerId>("npx");
  const [copied, setCopied] = useState(false);

  const prefix = RUNNERS.find((r) => r.id === runner)?.prefix ?? "npx";
  const cliCommand = `${prefix} shadcn@latest add https://odiaui.xyz/r/magnetic-letters.json`;
  const textToCopy = mode === "cli" ? cliCommand : TSX_SNIPPET;

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section className="mx-auto max-w-[1160px] px-5 sm:px-8">
      <div className="flex flex-col items-center text-center">
        <h2 className="flex flex-wrap items-center justify-center gap-3 text-[clamp(2rem,4.2vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.04em] text-fg">
          <span>How </span>
          <span className="icon-tile inline-grid size-12 align-middle" aria-hidden>
            <TerminalDuotoneIcon className="size-7" />
          </span>
          <span>odiaui works</span>
        </h2>

        {/* Spring-animated Pill Segmented Switcher */}
        <div
          role="tablist"
          aria-label="Install mode"
          className="mt-7 inline-flex items-center gap-1 rounded-full bg-surface p-1.5"
        >
          {MODES.map(({ id, label, Icon }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(id)}
                className={`relative inline-flex h-14 items-center gap-2.5 rounded-full px-6 text-base font-medium transition-colors ${
                  active ? "text-fg" : "text-muted-foreground hover:text-fg"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="how-works-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(15,23,42,0.12)] dark:bg-panel"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Icon className="size-6" />
                  <span>{label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean Browser Showcase Window */}
      <div className="floating-card mt-8 overflow-hidden rounded-[26px] border border-line">
        <div className="flex items-center justify-between gap-4 bg-surface/80 px-5 py-3">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-fg/15" />
            <span className="size-2.5 rounded-full bg-fg/15" />
            <span className="size-2.5 rounded-full bg-fg/15" />
          </div>

          <div className="hidden rounded-full bg-bg px-4 py-1 text-xs font-medium text-muted-foreground sm:block">
            odiaui.xyz/docs/magnetic-letters
          </div>

          {mode !== "manual" ? (
            <button type="button" onClick={onCopy} className="btn-secondary h-10 px-3 text-xs">
              {copied ? (
                <CheckDuotoneIcon className="size-3.5 text-accent" />
              ) : (
                <CopyDuotoneIcon className="size-3.5" />
              )}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          ) : (
            <span className="w-14" aria-hidden />
          )}
        </div>

        <div className="grid min-h-[290px] grid-cols-1 bg-bg sm:grid-cols-[210px_1fr]">
          <div className="hidden flex-col gap-1.5 bg-surface/45 p-4 sm:flex">
            <span className="px-3 pb-1 text-xs font-semibold text-muted-foreground">
              Components
            </span>
            {["Button", "Magnetic Letters", "Lanyard ID Card", "Hold to Delete", "Invoice Printer"].map(
              (name, idx) => (
                <div
                  key={name}
                  className={`rounded-full px-3 py-1.5 text-[12px] ${
                    idx === 1
                      ? "bg-accent-soft font-medium text-accent-ink"
                      : "text-muted-foreground"
                  }`}
                >
                  {name}
                </div>
              ),
            )}
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-10">
            {mode === "cli" && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {RUNNERS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRunner(item.id)}
                      className={`h-10 rounded-full px-4 text-xs font-medium transition-all ${
                        runner === item.id
                          ? "btn-primary"
                          : "bg-surface text-muted-foreground hover:bg-panel hover:text-fg"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="no-scrollbar overflow-x-auto rounded-2xl bg-surface px-5 py-4 font-mono text-[13px] text-fg whitespace-nowrap">
                  <span className="mr-2 select-none text-accent">$</span>
                  <span>{highlight(cliCommand)}</span>
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckDuotoneIcon className="size-3.5 text-accent" />
                    Copies source directly
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckDuotoneIcon className="size-3.5 text-accent" />
                    Installs peer deps
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckDuotoneIcon className="size-3.5 text-accent" />
                    Zero runtime lock-in
                  </span>
                </div>
              </div>
            )}

            {mode === "tsx" && (
              <pre className="no-scrollbar overflow-x-auto rounded-2xl bg-surface p-5 font-mono text-[12.5px] leading-[1.75] text-fg">
                <code>{highlight(TSX_SNIPPET)}</code>
              </pre>
            )}

            {mode === "manual" && (
              <div className="grid gap-2.5">
                {STRUCTURE_ITEMS.map((file) => (
                  <div
                    key={file.path}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-surface px-4 py-3 text-xs"
                  >
                    <code className="font-mono font-medium text-fg">{file.path}</code>
                    <span className="text-muted-foreground">{file.note}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
