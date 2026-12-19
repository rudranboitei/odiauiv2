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
