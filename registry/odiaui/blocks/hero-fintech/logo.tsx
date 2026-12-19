export function Logo({ name = "Dunepay", className = "" }: { name?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-2xl font-medium tracking-[-0.02em] text-neutral-950 ${className}`}>
      <svg aria-hidden viewBox="0 0 28 28" className="size-[30px]">
        <path d="M2 20c5-9 9-9 13-3s8 2 11-6v13H2z" fill="currentColor" />
        <circle cx="20" cy="8" r="4" fill="currentColor" />
      </svg>
      {name}
    </span>
  );
}
