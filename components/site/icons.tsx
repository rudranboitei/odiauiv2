type IconProps = { className?: string };

/** Crisp duotone icon library (subtle 18% interior fill + 1.6px clean stroke). */

export function BrandMark({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="3.2" />
      <rect x="10.25" y="10.25" width="3.5" height="3.5" rx="1" fill="currentColor" opacity="0.65" />
    </svg>
  );
}

export function ComponentIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.75" y="2.75" width="6" height="6" rx="1.6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11.25" y="2.75" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2.75" y="11.25" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11.25" y="11.25" width="6" height="6" rx="1.6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function BlocksIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.75" y="3" width="14.5" height="6" rx="1.6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2.75" y="11" width="6.5" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11.25" y="11" width="6" height="6" rx="1.6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function TemplatesIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.75" y="3" width="14.5" height="14" rx="2.2" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.75 7.25h14.5M7.5 7.25V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function DocsIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M5 2.75h6.5L15.75 7v10.25a1.25 1.25 0 0 1-1.25 1.25H5A1.25 1.25 0 0 1 3.75 17.25V4A1.25 1.25 0 0 1 5 2.75Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M11.5 2.75V7h4.25M7 10.75h6M7 13.75h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HomeIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M3.25 8.75 10 3l6.75 5.75v7.5a1.25 1.25 0 0 1-1.25 1.25h-11a1.25 1.25 0 0 1-1.25-1.25v-7.5Z"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 17.5V12a2 2 0 0 1 4 0v5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BookIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M3.5 4.25A1.5 1.5 0 0 1 5 2.75h4.25a2 2 0 0 1 2 2v12.5a1.5 1.5 0 0 0-1.5-1.5H5a1.5 1.5 0 0 1-1.5-1.5v-10Zm13 0A1.5 1.5 0 0 0 15 2.75h-3.75v13H15a1.5 1.5 0 0 0 1.5-1.5v-10Z"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScaleIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M10 3v13.5M6.5 16.5h7M4.5 6.5h11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M4.5 6.5 2.75 11a2 2 0 0 0 3.5 0L4.5 6.5Zm11 0L13.75 11a2 2 0 0 0 3.5 0L15.5 6.5Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChatBubbleIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M3.5 5.25A2.25 2.25 0 0 1 5.75 3h8.5a2.25 2.25 0 0 1 2.25 2.25v6.5A2.25 2.25 0 0 1 14.25 14H8.5l-3.75 3v-3H5.75A2.25 2.25 0 0 1 3.5 11.75v-6.5Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M7.25 7.75h5.5M7.25 10.25h3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function TypeMotionIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="3" y="3.5" width="14" height="13" rx="2.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 7.5h7M10 7.5v5.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function TerminalDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.75" y="3.5" width="14.5" height="13" rx="2.5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.25 8l2.5 2-2.5 2M10.25 12h3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function EyeDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M2.5 10s2.75-4.75 7.5-4.75S17.5 10 17.5 10s-2.75 4.75-7.5 4.75S2.5 10 2.5 10Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.25" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function CodeDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.75" y="3.5" width="14.5" height="13" rx="2.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 8l-2.25 2L8 12M12 8l2.25 2L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CopyDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="7" y="7" width="9.5" height="9.5" rx="2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 12.75H4.75A1.75 1.75 0 0 1 3 11V4.75A1.75 1.75 0 0 1 4.75 3H11a1.75 1.75 0 0 1 1.75 1.75V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SearchIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <circle cx="9" cy="9" r="5.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
      <path d="m13.25 13.25 3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ReplayIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M4.5 9.5a5.5 5.5 0 1 1 1.4 3.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M4.25 5.5v4h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExpandIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="3" y="3" width="14" height="14" rx="2.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M12.5 3.75h3.75V7.5M7.5 16.25H3.75V12.5M16 4l-4.25 4.25M4 16l4.25-4.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ExternalIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M11 4h5v5M15.75 4.25 9.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 11.75v3a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V6a1.5 1.5 0 0 1 1.5-1.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function GitHubIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.45}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6.25 13.75v-2.05c0-.55.18-.95.45-1.15-1.65-.2-3.35-.8-3.35-3.6 0-.8.28-1.45.75-1.95-.08-.2-.33-.95.07-1.95 0 0 .62-.2 2.03.75a6.9 6.9 0 0 1 3.6 0c1.41-.95 2.03-.75 2.03-.75.4 1 .15 1.75.07 1.95.47.5.75 1.15.75 1.95 0 2.8-1.7 3.4-3.35 3.6.32.28.55.75.55 1.5v2.15" />
      <path d="M6.25 12.25c-1.75.5-2.25-.75-3-1" />
    </svg>
  );
}

export function XIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.45}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 2.75h2.6l7.4 10.5h-2.6L3 2.75Z" />
      <path d="M12.5 2.75L3.5 13.25" />
    </svg>
  );
}

export function CategoryIcon({
  category,
  className = "size-4 shrink-0",
}: {
  category: string;
  className?: string;
}) {
  const key = category.toLowerCase();
  if (key.startsWith("block")) return <BlocksIcon className={className} />;
  if (key.startsWith("template")) return <TemplatesIcon className={className} />;
  return <ComponentIcon className={className} />;
}
