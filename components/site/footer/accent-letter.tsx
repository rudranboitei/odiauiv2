import type { ReactNode } from "react";

/** Decorative serif treatment for the first letter of the footer signature. */
export function AccentLetter({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal italic tracking-[-0.04em]">{children}</span>;
}
