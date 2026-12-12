import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ChatSuggestion = { icon?: LucideIcon; label: string; prompt: string };

type ChatWelcomeProps = {
  heading: string;
  /** Mark shown above the heading. */
  logo?: React.ReactNode;
  /** Goes under the heading: a mode switcher, a project tag. */
  header?: React.ReactNode;
  suggestions?: ChatSuggestion[];
  onSuggestion?: (suggestion: ChatSuggestion) => void;
  /** The input goes here. */
  children?: React.ReactNode;
  className?: string;
};

/** The empty state: a heading, your input, and one-tap suggestions. */
function ChatWelcome({ heading, logo, header, suggestions, onSuggestion, children, className }: ChatWelcomeProps) {
  return (
    <div className={cn("w-full max-w-2xl", className)}>
      <div className="mb-6 flex flex-col items-center gap-4 text-center">
        {logo && <span className="grid size-12 place-items-center rounded-2xl border bg-card shadow-sm">{logo}</span>}
        <h1 className="text-balance text-3xl font-medium tracking-tight md:text-[34px]">{heading}</h1>
        {header}
      </div>
      {children}
      {suggestions && suggestions.length > 0 && (
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => onSuggestion?.(s)}
              className="flex items-center gap-2 rounded-full border bg-card px-3.5 py-2 text-sm text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {s.icon && <s.icon className="size-4" />}{s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export { ChatWelcome };
export type { ChatWelcomeProps, ChatSuggestion };
