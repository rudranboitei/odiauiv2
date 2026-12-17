import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

function StoreButton({ href = "#", small, label, icon }: { href?: string; small: string; label: string; icon: ReactNode }) {
  return (
    <a href={href} className="inline-flex h-14 items-center gap-2.5 rounded-full bg-neutral-950 pl-4 pr-6 text-left text-white transition-transform duration-300 hover:-translate-y-0.5">
      {icon}
      <span className="flex flex-col">
        <span className="text-[10px] leading-3 text-white/80">{small}</span>
        <span className="text-[17px] font-semibold leading-5">{label}</span>
      </span>
    </a>
  );
}

export function StoreButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-3", className)}>
      <StoreButton
        small="Download on the"
        label="App Store"
        icon={
          <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-white">
            <path d="M16.4 12.6c0-2.4 2-3.5 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9s-1.9-.9-3.2-.8c-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.8.8 3.1.8 2.1-1.2 2.9-2.4c.9-1.3 1.3-2.6 1.3-2.7 0 0-2.3-.9-2.3-3.6zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z" />
          </svg>
        }
      />
      <StoreButton
        small="GET IT ON"
        label="Google Play"
        icon={
          <svg aria-hidden viewBox="0 0 24 24" className="size-6">
            <path d="M3 2l11 10L3 22z" fill="#00d2ff" />
            <path d="M14 12l3.5-3.5L21 10.5c1 .6 1 2.4 0 3L17.5 15.5z" fill="#ffc400" />
            <path d="M3 2l14.5 6.5L14 12z" fill="#00e676" />
            <path d="M3 22l11-10 3.5 3.5z" fill="#ff3d57" />
          </svg>
        }
      />
    </div>
  );
}
