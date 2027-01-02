"use client"

import { useState, type CSSProperties } from "react"
import { FiBriefcase, FiEdit3, FiHome, FiMail, FiUser } from "react-icons/fi"
import { BottomNav, type BottomNavItem } from "@/registry/odiaui/components/bottom-nav"

const navItems: BottomNavItem[] = [
  { id: "home", label: "Home", icon: FiHome, href: "#home" },
  { id: "about", label: "About", icon: FiUser, href: "#about" },
  { id: "work", label: "Work", icon: FiBriefcase, href: "#work" },
  { id: "blog", label: "Blog", icon: FiEdit3, href: "#blog" },
  { id: "contact", label: "Contact", icon: FiMail, href: "#contact" },
]

const ACCENTS = [
  ["Ink", "#18181b"],
  ["Blue", "#2563eb"],
  ["Green", "#15803d"],
  ["Pink", "#db2777"],
] as const

const SPEEDS = [
  ["Slow", 0.6],
  ["Normal", 1],
  ["Fast", 1.6],
] as const

/* White theme only: white page, off-white surfaces, no shadows or gradients. */
function makeTheme(accent: string): CSSProperties {
  return {
    colorScheme: "light",
    "--demo-bg": "#ffffff",
    "--demo-surface": "#f4f4f5",
    "--demo-line": "#e4e4e7",
    "--demo-fg": "#18181b",
    "--demo-muted": "#52525b",
    "--nav-bg": "#f4f4f5",
    "--nav-fg": "#18181b",
    "--nav-pill": accent,
    "--nav-on": "#ffffff",
  } as CSSProperties
}

function Controls({
  accent,
  onAccentChange,
  speed,
  onSpeedChange,
}: {
  accent: string
  onAccentChange: (accent: string) => void
  speed: number
  onSpeedChange: (speed: number) => void
}) {
  return (
    <header className="fixed top-[calc(1rem+env(safe-area-inset-top))] left-1/2 z-50 flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-3">
      <div
        className="flex items-center gap-1 rounded-full border border-(--demo-line) bg-(--demo-surface) p-1"
        role="group"
        aria-label="Nav color"
      >
        {ACCENTS.map(([name, color]) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            title={name}
            aria-pressed={accent === color}
            onClick={() => onAccentChange(color)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border-2 border-transparent transition-colors aria-pressed:border-(--demo-fg) aria-pressed:bg-(--demo-bg)"
          >
            <span className="size-6 rounded-full" style={{ background: color }} />
          </button>
        ))}
      </div>
      <div
        className="flex items-center gap-1 rounded-full border border-(--demo-line) bg-(--demo-surface) p-1"
        role="group"
        aria-label="Transition speed"
      >
        {SPEEDS.map(([name, value]) => (
          <button
            key={name}
            type="button"
            aria-pressed={speed === value}
            onClick={() => onSpeedChange(value)}
            className="h-11 cursor-pointer rounded-full px-4 text-sm font-medium text-(--demo-muted) transition-colors aria-pressed:bg-(--demo-fg) aria-pressed:text-(--demo-bg)"
          >
            {name}
          </button>
        ))}
      </div>
    </header>
  )
}

export function BottomNavDemo() {
  const [active, setActive] = useState("home")
  const activeLabel = navItems.find((item) => item.id === active)?.label
  const compactItems = navItems.map(({ id, label, icon }) => ({ id, label, icon }))

  return (
    <div
      style={makeTheme(ACCENTS[0][1])}
      className="@container relative h-[320px] w-full max-w-[560px] overflow-hidden rounded-3xl border border-(--demo-line) bg-(--demo-bg) text-(--demo-fg) [transform:translateZ(0)] sm:h-[400px] [[data-catalog-card]_&]:h-full [[data-catalog-card]_&]:max-w-full"
    >
      <div className="grid h-full place-content-center pb-16">
        <p className="text-2xl font-medium text-(--demo-muted)">{activeLabel}</p>
      </div>
      <BottomNav
        items={compactItems}
        value={active}
        onChange={setActive}
        className="@max-[340px]:origin-bottom @max-[340px]:scale-[0.78]"
      />
    </div>
  )
}

export function BottomNavFullPreview() {
  const [accent, setAccent] = useState<string>(ACCENTS[0][1])
  const [speed, setSpeed] = useState<number>(1)

  return (
    <main style={makeTheme(accent)} className="min-h-dvh bg-(--demo-bg) text-(--demo-fg)">
      <Controls accent={accent} onAccentChange={setAccent} speed={speed} onSpeedChange={setSpeed} />

      {/* Flat sections, only so the nav has something to track while scrolling. */}
      {navItems.map(({ id, label }, i) => (
        <section
          key={id}
          id={id}
          className="grid min-h-dvh place-content-center justify-items-center gap-3 px-6 even:bg-[#fafafa]"
        >
          <h2 className="text-4xl font-semibold">{label}</h2>
          {i === 0 && <p className="text-base text-(--demo-muted)">Scroll or tap the nav</p>}
        </section>
      ))}

      <BottomNav items={navItems} speed={speed} />
    </main>
  )
}
