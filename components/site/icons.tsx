export function ComponentIcon({ className = "size-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
      <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
      <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
      <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
    </svg>
  );
}

export function BlocksIcon({ className = "size-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="2.5" width="11" height="4.5" rx="1" />
      <rect x="2.5" y="9" width="5" height="4.5" rx="1" />
      <rect x="9.25" y="9" width="4.25" height="4.5" rx="1" />
    </svg>
  );
}

export function TemplatesIcon({ className = "size-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" />
      <path d="M2.5 5.75h11M6.25 5.75v7.75" />
    </svg>
  );
}

export function GitHubIcon({ className = "size-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6.25 13.75v-2.05c0-.55.18-.95.45-1.15-1.65-.2-3.35-.8-3.35-3.6 0-.8.28-1.45.75-1.95-.08-.2-.33-.95.07-1.95 0 0 .62-.2 2.03.75a6.9 6.9 0 0 1 3.6 0c1.41-.95 2.03-.75 2.03-.75.4 1 .15 1.75.07 1.95.47.5.75 1.15.75 1.95 0 2.8-1.7 3.4-3.35 3.6.32.28.55.75.55 1.5v2.15" />
      <path d="M6.25 12.25c-1.75.5-2.25-.75-3-1" />
    </svg>
  );
}

export function XIcon({ className = "size-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 2.75h2.6l7.4 10.5h-2.6L3 2.75Z" />
      <path d="M12.5 2.75L3.5 13.25" />
    </svg>
  );
}

export function SearchIcon({ className = "size-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  );
}

export function DocsIcon({ className = "size-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 2.25h5.25l3.25 3.25V13a.75.75 0 0 1-.75.75H4A.75.75 0 0 1 3.25 13V3A.75.75 0 0 1 4 2.25Z" />
      <path d="M9.25 2.25V5.5h3.25M5.5 8.5h5M5.5 11h3.5" />
    </svg>
  );
}

export function CategoryIcon({
  category,
  className = "size-3.5 shrink-0",
}: {
  category: string;
  className?: string;
}) {
  const key = category.toLowerCase();
  if (key.startsWith("block")) return <BlocksIcon className={className} />;
  if (key.startsWith("template")) return <TemplatesIcon className={className} />;
  return <ComponentIcon className={className} />;
}
