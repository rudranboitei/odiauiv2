"use client"

import { useEffect, useId, useState, type CSSProperties } from "react"
import { motion } from "motion/react"
import { useTheme } from "next-themes"
import { FiArrowUpRight, FiBriefcase, FiEdit3, FiHome, FiMail, FiMoon, FiSun, FiUser } from "react-icons/fi"
import { BottomNav, type BottomNavItem } from "@/registry/odiaui/components/bottom-nav"

const navItems: BottomNavItem[] = [
  { id: "home", label: "Home", icon: FiHome, href: "#home" },
  { id: "about", label: "About", icon: FiUser, href: "#about" },
  { id: "work", label: "Work", icon: FiBriefcase, href: "#work" },
  { id: "blog", label: "Blog", icon: FiEdit3, href: "#blog" },
  { id: "contact", label: "Contact", icon: FiMail, href: "#contact" },
]

const ACCENTS = [
  ["Ink", ""],
  ["Blue", "#2563eb"],
  ["Green", "#15803d"],
  ["Pink", "#db2777"],
] as const

const SPEEDS = [
  ["Slow", 0.6],
  ["Normal", 1],
  ["Fast", 1.6],
] as const

const projects = [
  {
    name: "Ledger",
    type: "Fintech · 2026",
    blurb: "A realtime treasury workspace that makes cash flow legible at a glance.",
    cover: "bg-[linear-gradient(135deg,#38bdf8,#1d4ed8_58%,#172554)]",
  },
  {
    name: "Fieldnote",
    type: "Research · 2025",
    blurb: "An offline-first journal for teams collecting messy observations in the field.",
    cover: "bg-[linear-gradient(135deg,#fbbf24,#ea580c_58%,#431407)]",
  },
  {
    name: "Orbit Health",
    type: "Care · 2025",
    blurb: "A calmer care-coordination hub for clinics, patients and families.",
    cover: "bg-[linear-gradient(135deg,#34d399,#0f766e_58%,#042f2e)]",
  },
]

const notes = [
  {
    date: "Sep 2026",
    read: "4 min",
    title: "Motion should explain, not perform",
    blurb: "A short case for keeping interface transitions proportional to the change they describe.",
  },
  {
    date: "Jul 2026",
    read: "6 min",
    title: "Designing the empty state first",
    blurb: "What happens before the data arrives often decides whether a product feels trustworthy.",
  },
  {
    date: "May 2026",
    read: "3 min",
    title: "One accent color is usually enough",
    blurb: "Constraint as a way to make interactive states obvious across dense product surfaces.",
  },
]

const previewCopy: Record<string, { eyebrow: string; title: string; text: string }> = {
  home: {
    eyebrow: "Home",
    title: "Calm interfaces, clear outcomes.",
    text: "Tap the dock to watch the liquid indicator travel between tabs.",
  },
  about: {
    eyebrow: "About",
    title: "Seven years of shipping.",
    text: "Product design, systems thinking and front-end craft in one practice.",
  },
  work: {
    eyebrow: "Work",
    title: "Selected projects",
    text: "Fintech dashboards, research journals and care tools.",
  },
  blog: {
    eyebrow: "Blog",
    title: "Notes on craft",
    text: "Short essays on motion, hierarchy and product taste.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something clear.",
    text: "Open for select product and interface engagements.",
  },
}

function makeTheme(dark: boolean, accent: string): CSSProperties {
  const ink = dark ? "#f5f2ea" : "#151412"
  const pill = accent || ink
  return {
    "--demo-bg": dark ? "#0b0c0f" : "#f4f1ea",
    "--demo-fg": ink,
    "--demo-card": dark ? "#17191e" : "#fffdf8",
    "--demo-muted": dark ? "#9a9ca6" : "#615c53",
    "--demo-line": dark ? "rgba(255,255,255,0.11)" : "rgba(21,20,18,0.11)",
    "--demo-accent": accent || (dark ? "#8ab4ff" : "#2563eb"),
    "--nav-bg": dark ? "#17191e" : "#ffffff",
    "--nav-fg": ink,
    "--nav-pill": pill,
    "--nav-on": accent ? "#ffffff" : dark ? "#0b0c0f" : "#ffffff",
  } as CSSProperties
}

function useDemoTheme() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [override, setOverride] = useState<"light" | "dark" | null>(null)
  useEffect(() => setMounted(true), [])
  const site = mounted && resolvedTheme === "dark" ? "dark" : "light"
  const dark = (override ?? site) === "dark"
  return { dark, toggle: () => setOverride(dark ? "light" : "dark") }
}

function Controls({
  dark,
  onToggleDark,
  accent,
  onAccentChange,
  speed,
  onSpeedChange,
}: {
  dark: boolean
  onToggleDark: () => void
  accent: string
  onAccentChange: (accent: string) => void
  speed: number
  onSpeedChange: (speed: number) => void
}) {
  const speedId = useId()
  const ink = dark ? "#f5f2ea" : "#151412"

  return (
    <header className="fixed top-[calc(0.75rem+env(safe-area-inset-top))] left-1/2 z-50 flex w-max max-w-[calc(100%-1rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-0.5 rounded-3xl border border-(--demo-line) bg-(--demo-card) p-1.5 shadow-[0_10px_32px_rgba(0,0,0,0.12)] sm:gap-1 sm:rounded-full">
      <div className="flex shrink-0 items-center gap-0.5" role="group" aria-label="Water color">
        {ACCENTS.map(([name, c]) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-pressed={accent === c}
            onClick={() => onAccentChange(c)}
            className="grid size-7 cursor-pointer place-items-center rounded-full border-2 border-transparent transition-colors aria-pressed:border-(--demo-fg) sm:size-8"
          >
            <span className="size-4 rounded-full sm:size-[18px]" style={{ background: c || ink }} />
          </button>
        ))}
      </div>
      <div className="flex shrink-0 rounded-full bg-neutral-500/10 p-0.5 text-[11px] font-medium sm:text-xs" role="group" aria-label="Transition speed">
        {SPEEDS.map(([name, s]) => (
          <button
            key={name}
            type="button"
            aria-pressed={speed === s}
            onClick={() => onSpeedChange(s)}
            className="relative h-7 cursor-pointer rounded-full px-1.5 sm:px-2.5"
          >
            {speed === s && (
              <motion.span
                layoutId={`bottom-nav-speed-${speedId}`}
                className="absolute inset-0 rounded-full bg-(--demo-fg)"
              />
            )}
            <span className={`relative ${speed === s ? "text-(--demo-bg)" : "text-(--demo-muted)"}`}>{name}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onToggleDark}
        aria-label={dark ? "Light mode" : "Dark mode"}
        title={dark ? "Light mode" : "Dark mode"}
        className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-(--demo-fg) transition-colors hover:bg-neutral-500/10 sm:size-8"
      >
        {dark ? <FiSun className="size-4" /> : <FiMoon className="size-4" />}
      </button>
    </header>
  )
}

export function BottomNavDemo() {
  const { dark } = useDemoTheme()
  const [active, setActive] = useState("home")
  const style = makeTheme(dark, "")
  const copy = previewCopy[active] ?? previewCopy.home
  const compactItems = navItems.map(({ id, label, icon }) => ({ id, label, icon }))

  return (
    <div
      style={style}
      className="@container relative h-[320px] w-full max-w-[560px] overflow-hidden rounded-3xl border border-(--demo-line) bg-(--demo-bg) font-['Bricolage_Grotesque',system-ui,sans-serif] text-(--demo-fg) [transform:translateZ(0)] sm:h-[400px] [[data-catalog-card]_&]:h-full [[data-catalog-card]_&]:max-w-full"
    >
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&display=swap" />
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-(--demo-accent) opacity-15 blur-3xl" />
      <div className="flex h-full flex-col p-5 pb-24 sm:p-7 sm:pb-28">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-(--demo-muted) uppercase">
            <span className="size-2 rounded-full bg-(--demo-accent)" />
            {copy.eyebrow}
          </span>
          <span className="rounded-full border border-(--demo-line) bg-(--demo-card) px-2.5 py-1 text-[10px] font-medium text-(--demo-muted)">
            Tap the dock
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-center py-3">
          <h3 className="max-w-sm text-balance text-[clamp(1.25rem,7.2cqw,2.7rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
            {copy.title}
          </h3>
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-(--demo-muted) sm:text-sm @max-[230px]:hidden">{copy.text}</p>
          <div className="mt-4 flex items-center gap-1.5 @max-[230px]:hidden" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full ${i === 0 ? "w-7 bg-(--demo-accent)" : "w-3 bg-neutral-500/25"}`}
              />
            ))}
          </div>
        </div>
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
  const { dark, toggle } = useDemoTheme()
  const [accent, setAccent] = useState("")
  const [speed, setSpeed] = useState(1)
  const style = makeTheme(dark, accent)

  return (
    <main
      style={style}
      className="min-h-dvh overflow-x-clip bg-(--demo-bg) font-['Bricolage_Grotesque',system-ui,sans-serif] text-(--demo-fg) transition-colors duration-300"
    >
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&display=swap" />
      <Controls
        dark={dark}
        onToggleDark={toggle}
        accent={accent}
        onAccentChange={setAccent}
        speed={speed}
        onSpeedChange={setSpeed}
      />

      <section id="home" className="relative flex min-h-dvh items-center overflow-hidden px-5 pt-[clamp(4.75rem,15vh,7rem)] pb-[clamp(6rem,16vh,8rem)] sm:px-8 lg:px-12">
        <div aria-hidden className="pointer-events-none absolute -top-20 right-[-12%] size-[420px] rounded-full bg-(--demo-accent) opacity-20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-(--demo-bg) to-transparent" />
        <div className="relative mx-auto w-full max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-(--demo-line) bg-(--demo-card) px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-(--demo-muted) uppercase sm:text-[11px]">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Available for select projects
          </div>
          <h1 className="mt-[clamp(0.65rem,3vh,1.5rem)] max-w-4xl text-[clamp(2.35rem,7.2vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.055em]">
            I design calm interfaces for <span className="text-(--demo-accent)">ambitious</span> products.
          </h1>
          <p className="mt-[clamp(0.6rem,2.5vh,1.25rem)] max-w-xl text-sm leading-relaxed text-(--demo-muted) sm:text-base">
            Mina Park is a product designer and front-end engineer turning complex workflows into clear, tactile experiences.
          </p>
          <div className="mt-[clamp(0.8rem,3.2vh,2rem)] flex flex-wrap items-center gap-2">
            <a
              href="#work"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-(--demo-fg) px-4 text-sm font-semibold text-(--demo-bg) transition-transform hover:-translate-y-0.5"
            >
              View selected work
              <FiArrowUpRight className="size-4" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex h-10 items-center rounded-full border border-(--demo-line) bg-(--demo-card) px-4 text-sm font-medium transition-colors hover:border-(--demo-fg)"
            >
              Start a conversation
            </a>
          </div>
          <p className="mt-[clamp(0.75rem,2.4vh,1.5rem)] hidden items-center gap-2 text-xs text-(--demo-muted) sm:flex">
            <span className="inline-block h-px w-8 bg-(--demo-line)" />
            Scroll to watch the dock track every section
          </p>
        </div>
      </section>

      <section id="about" className="flex min-h-dvh items-center px-5 pt-24 pb-32 sm:px-8 lg:px-12">
        <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-(--demo-accent) uppercase">About</p>
            <h2 className="mt-3 text-[clamp(2rem,5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
              Clarity is a feature, not a finish line.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-(--demo-muted) sm:text-base">
              I partner with small product teams from first sketch to shipped interface, shaping flows, design systems and the motion that ties them together.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Product strategy", "Design systems", "Prototyping", "Front-end craft"].map((skill) => (
                <span key={skill} className="rounded-full border border-(--demo-line) bg-(--demo-card) px-3 py-1.5 text-xs font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 self-center sm:gap-3">
            {[
              ["7 yrs", "shipping digital products"],
              ["24", "launches across web and mobile"],
              ["12", "design systems built from scratch"],
              ["4", "continents of collaborators"],
            ].map(([stat, label]) => (
              <div key={label} className="rounded-2xl border border-(--demo-line) bg-(--demo-card) p-4 sm:rounded-3xl sm:p-5">
                <p className="text-[clamp(1.6rem,3.5vw,2.6rem)] font-extrabold leading-none tracking-[-0.04em]">{stat}</p>
                <p className="mt-2 text-[11px] leading-snug text-(--demo-muted) sm:text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="flex min-h-dvh items-center px-5 pt-24 pb-32 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-(--demo-accent) uppercase">Work</p>
              <h2 className="mt-3 text-[clamp(2rem,5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
                Selected work
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-(--demo-muted) sm:text-sm">
              Three recent products where strategy, interface and motion shipped together.
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-4">
            {projects.map((project, i) => (
              <article key={project.name} className="overflow-hidden rounded-2xl border border-(--demo-line) bg-(--demo-card) sm:rounded-3xl">
                <div className={`relative flex aspect-[16/10] items-end p-4 text-white ${project.cover}`}>
                  <div aria-hidden className="absolute -top-8 -right-6 size-28 rounded-full border border-white/25" />
                  <div aria-hidden className="absolute top-6 right-10 size-14 rounded-full border border-white/20" />
                  <span className="relative text-[10px] font-semibold tracking-[0.16em] uppercase opacity-80">
                    0{i + 1}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold tracking-[-0.02em]">{project.name}</h3>
                      <p className="mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-(--demo-muted) uppercase">
                        {project.type}
                      </p>
                    </div>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-(--demo-line)">
                      <FiArrowUpRight className="size-3.5" aria-hidden />
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-(--demo-muted) sm:text-sm">{project.blurb}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="flex min-h-dvh items-center px-5 pt-24 pb-32 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-4xl">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-(--demo-accent) uppercase">Blog</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(2rem,5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
              Notes on craft
            </h2>
            <p className="max-w-xs text-xs leading-relaxed text-(--demo-muted) sm:text-sm">
              Occasional writing on interface decisions, motion and product taste.
            </p>
          </div>
          <div className="mt-6 divide-y divide-(--demo-line) overflow-hidden rounded-2xl border border-(--demo-line) bg-(--demo-card) sm:rounded-3xl">
            {notes.map((note) => (
              <article key={note.title} className="grid gap-2 p-4 sm:grid-cols-[104px_1fr] sm:gap-5 sm:p-5">
                <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-(--demo-muted) uppercase sm:flex-col sm:items-start sm:gap-1">
                  <span>{note.date}</span>
                  <span>{note.read} read</span>
                </div>
                <div>
                  <h3 className="text-base font-bold tracking-[-0.02em] sm:text-lg">{note.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-(--demo-muted) sm:text-sm">{note.blurb}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="flex min-h-dvh flex-col justify-center px-5 pt-24 pb-32 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-4xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-(--demo-accent) uppercase">Contact</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-[clamp(2.1rem,5.8vw,4.4rem)] font-extrabold leading-[1] tracking-[-0.05em]">
            Have a gnarly problem worth making simple?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-(--demo-muted) sm:text-base">
            Tell me what you are building, where it feels stuck, and what a great outcome looks like. I reply within two working days.
          </p>
          <a
            href="mailto:hello@minapark.design"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-(--demo-fg) px-5 text-sm font-semibold text-(--demo-bg) transition-transform hover:-translate-y-0.5"
          >
            hello@minapark.design
            <FiArrowUpRight className="size-4" aria-hidden />
          </a>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {["LinkedIn", "Dribbble", "GitHub"].map((social) => (
              <span key={social} className="rounded-full border border-(--demo-line) bg-(--demo-card) px-3 py-1.5 text-xs font-medium">
                {social}
              </span>
            ))}
          </div>
        </div>
        <footer className="mx-auto mt-10 w-full max-w-4xl border-t border-(--demo-line) pt-4 text-center text-[10px] tracking-[0.12em] text-(--demo-muted) uppercase">
          Bottom Nav demo · Liquid scroll spy
        </footer>
      </section>

      <BottomNav items={navItems} speed={speed} />
    </main>
  )
}
