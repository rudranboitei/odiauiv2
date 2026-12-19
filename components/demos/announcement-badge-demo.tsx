import * as React from "react"
import {
  AnnouncementBadge as B, AnnouncementIcon as I, AnnouncementTag as T, AnnouncementDot as D,
} from "@/registry/odiaui/components/announcement-badge"

const S = ({ d, ...p }: { d: string } & React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-3.5" {...p}><path d={d} /></svg>
)
const Stars = () => (
  <span className="ml-1.5 flex gap-0.5 text-amber-400">
    {Array.from({ length: 5 }, (_, i) => (
      <svg key={i} viewBox="0 0 24 24" className="size-3.5" fill="currentColor"><path d="m12 2 3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7Z" /></svg>
    ))}
  </span>
)
const Mini = ({ children }: { children: React.ReactNode }) => <span className="flex items-center gap-1.5">{children}</span>
const Slack = () => <svg viewBox="0 0 24 24" className="size-4"><rect x="10" y="2" width="4" height="9" rx="2" fill="#36c5f0" /><rect x="13" y="10" width="9" height="4" rx="2" fill="#2eb67d" /><rect x="10" y="13" width="4" height="9" rx="2" fill="#ecb22e" /><rect x="2" y="10" width="9" height="4" rx="2" fill="#e01e5a" /></svg>
const Figma = () => <svg viewBox="0 0 24 24" className="size-4"><circle cx="15.5" cy="12" r="3.5" fill="#1abcfe" /><rect x="5" y="2" width="7" height="7" rx="3.5" fill="#f24e1e" /><rect x="12" y="2" width="7" height="7" rx="3.5" fill="#ff7262" /><rect x="5" y="9" width="7" height="7" rx="3.5" fill="#a259ff" /><rect x="5" y="16" width="7" height="6" rx="3" fill="#0acf83" /></svg>
const Notion = () => <svg viewBox="0 0 24 24" className="size-4"><rect x="3" y="3" width="18" height="18" rx="3" fill="#fff" stroke="currentColor" strokeWidth="1.6" /><path d="M8.5 16.5v-9l7 9v-9" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
const GitHub = () => <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" /></svg>
const Discord = () => <svg viewBox="0 0 24 24" className="size-5" fill="#5865f2"><path d="M20.3 4.4A17 17 0 0 0 16 3l-.2.4a15 15 0 0 1 3.9 1.9 13 13 0 0 0-11.4 0A15 15 0 0 1 12.2 3.4L12 3a17 17 0 0 0-4.3 1.4C5 8.4 4.2 12.3 4.6 16.2a17 17 0 0 0 5.1 2.6l1.1-1.8a11 11 0 0 1-1.7-.8l.4-.3a12 12 0 0 0 10.2 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.1-2.6c.5-4.5-.8-8.4-3.2-11.8ZM9.7 13.8c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" /></svg>
const Linear = () => <svg viewBox="0 0 24 24" className="size-5"><circle cx="12" cy="12" r="9" fill="#5e6ad2" /><path d="M5.5 14 10 18.5M5 11l8 8M7 7.5l9.5 9.5M10.5 5.5 18.5 13.5" stroke="#fff" strokeWidth="1.2" /></svg>

/** Every pill from the reference sheet. Copy the ones you need. */
export function AnnouncementBadgeDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <B leading={<Stars />}>Rated <b>4.9/5</b> by 2,000+ teams</B>
      <B leading={<I className="bg-[#ff6154] text-xs font-bold">P</I>}><b>#1</b> Product of the Day</B>
      <B leading={<I className="bg-transparent text-muted-foreground"><S d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M2 21h20M8 8h2M8 12h2M8 16h2" /></I>}>Trusted by <b>Fortune 500</b> design teams</B>
      <B leading={<T className="ml-0.5 font-mono">v3.0</T>}>Faster builds and a fresh dashboard</B>
      <B leading={<I className="bg-foreground"><S d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM6 11a6 6 0 0 0 12 0M12 17v4" /></I>}>New episode: scaling design systems</B>
      <B leading={<I className="bg-fuchsia-600"><S d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1ZM12 15l-3-3a22 22 0 0 1 2-4 13 13 0 0 1 11-6c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2ZM9 12H4s.5-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.5 4-2c1.1-1.6 0-5 0-5" /></I>}>Just shipped: dark mode everywhere</B>
      <B leading={<D className="bg-emerald-500" />}>All systems operational</B>
      <B leading={<span className="ml-0.5 flex items-center gap-1 rounded-md bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600 dark:bg-red-950 dark:text-red-400"><span className="size-1.5 rounded-full bg-red-500" />LIVE</span>}>Office hours starting now</B>
      <B leading={<D className="bg-amber-500" />}>Scheduled maintenance · Sun 02:00 UTC</B>
      <B leading={<T className="ml-0.5">-40%</T>}>Spring sale ends Sunday</B>
      <B leading={<I className="bg-red-500"><S d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7ZM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7Z" /></I>}>Refer a friend — you both get a free month</B>
      <B leading={<I className="bg-emerald-500"><S d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.7 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.5 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1ZM9 12l2 2 4-4" /></I>}>SOC 2 Type II certified</B>
      <B muted leading={<span className="ml-2">Integrates with</span>} trailing="chevron"><Mini><Slack /><Figma /><Notion /></Mini></B>
      <B leading={<span className="ml-1.5"><GitHub /></span>}><b>12.4k</b> stars on GitHub</B>
      <B muted leading={<span className="ml-2">Powered by</span>}><b className="text-foreground">▲ Edge Network</b></B>
      <B leading={<span className="ml-1.5"><Linear /></span>}><b>Built with Linear</b></B>
      <B leading={<span className="ml-1.5"><Discord /></span>}>Join <b>8,000+</b> on Discord</B>
      <B leading={<span className="ml-0.5 rounded-md bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">We're hiring</span>}>Remote · 6 open roles</B>
      <B trailing="arrow" leading={<span className="ml-2 text-muted-foreground"><S d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3Z" /></span>}>Read the 2026 Design Systems Report</B>
      <B trailing="Changelog" leading={<span className="ml-2 text-muted-foreground"><S d="M12 3v6M12 15v6M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></span>}>12 updates shipped this week</B>
    </div>
  )
}
