import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TLink } from "@/components/motion/page-transition";

type Props = {
  href?: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
};

function Arrow({ className = "" }: { className?: string }) {
  return (
    <span className={`absolute inset-0 grid place-items-center transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${className}`}>
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </span>
  );
}

/** Label pill + round arrow button. The arrow swaps on hover. */
export function PillButton({ href = "#", children, tone = "dark", className = "", onClick }: Props) {
  const color = tone === "dark" ? "bg-neutral-950 text-white" : "bg-white text-neutral-950";
  return (
    <TLink href={href} onClick={onClick} className={cn("group inline-flex select-none items-center gap-0.5", className)}>
      <span className={`inline-flex h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full px-6 text-[15px] font-semibold transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-0.5 ${color}`}>
        {children}
      </span>
      <span className={`relative size-12 shrink-0 overflow-hidden rounded-full ${color}`}>
        <Arrow className="group-hover:translate-x-full" />
        <Arrow className="-translate-x-full group-hover:translate-x-0" />
      </span>
    </TLink>
  );
}
