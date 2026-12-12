"use client";
import * as React from "react";
import { Bot, Brain, Check, ChevronDown, Code, FileText, Globe, LayoutGrid, LogOut, MessageSquare, Palette, PanelLeft, Settings, Sparkles, Zap, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChatAttachment } from "@/components/ui/chat-attachment";
import { ChatHeader, ChatShareButton } from "@/components/ui/chat-header";
import { ChatInput } from "@/components/ui/chat-input";
import { ChatLogo } from "@/components/ui/chat-logo";
import { ChatAssistantMessage, ChatUserMessage, type ChatMessageData } from "@/components/ui/chat-message";
import { ChatModeSwitcher } from "@/components/ui/chat-mode-switcher";
import { ChatMenuItem, chatScrollbar } from "@/components/ui/chat-popover";
import { ChatSidebar } from "@/components/ui/chat-sidebar";
import { ChatWelcome } from "@/components/ui/chat-welcome";

/* ────────────────────────────────────────────────────────────────────────────
   Odia · Chat UI
   This file only wires state and dummy data to the chat-* components.
   Replace `craft()` with your own API call to go from demo to real.
──────────────────────────────────────────────────────────────────────────── */

type Mode = "chat" | "agent" | "code" | "design"
type Group = "Today" | "Yesterday" | "Previous 7 days"
type Chat = { id: string; title: string; group: Group; project?: string; pinned?: boolean; mode: Mode; messages: ChatMessageData[] }

const uid = () => Math.random().toString(36).slice(2, 9)
let seedN = 0
const sid = () => `seed-${seedN++}`
const FENCE = "```"

/* ── Dummy data ─────────────────────────────────────────────────────────── */

const MODELS = [
  { id: "odia-1", name: "Odia 1", description: "Balanced for everyday work", ms: 1600 },
  { id: "odia-1-mini", name: "Odia 1 Mini", description: "Fastest answers, lighter reasoning", ms: 700 },
  { id: "odia-1-pro", name: "Odia 1 Pro", description: "Deep reasoning for hard problems", ms: 3200 },
]

const PROJECTS = ["Growth Campaign", "Content Engine", "User Research"]

const MODES: Record<Mode, {
  label: string; heading: string; placeholder: string
  suggestions: { icon: LucideIcon; label: string; prompt: string }[]
}> = {
  chat: {
    label: "Chat", heading: "Where should we start?", placeholder: "Ask anything...",
    suggestions: [
      { icon: Sparkles, label: "Write a launch note", prompt: "Write a short launch announcement for our new component library" },
      { icon: FileText, label: "Summarize a document", prompt: "Summarize the key decisions from our last planning doc" },
      { icon: MessageSquare, label: "Plan my week", prompt: "Help me plan a focused week with three priorities" },
      { icon: Brain, label: "Explain simply", prompt: "Explain how design tokens work, simply" },
    ],
  },
  agent: {
    label: "Agent", heading: "What should I take care of?", placeholder: "Describe a task for the agent...",
    suggestions: [
      { icon: Zap, label: "Triage open issues", prompt: "Triage my open issues and group them by theme" },
      { icon: FileText, label: "Weekly status report", prompt: "Draft a weekly status report from this week's work" },
      { icon: Globe, label: "Research competitors", prompt: "Research three competitors and compare their pricing" },
      { icon: LayoutGrid, label: "Clean up backlog", prompt: "Clean up my backlog and flag stale items" },
    ],
  },
  code: {
    label: "Code", heading: "What are we building?", placeholder: "Describe the code you need...",
    suggestions: [
      { icon: Code, label: "Debounced search hook", prompt: "Write a React hook for a debounced search input" },
      { icon: Code, label: "Review a component", prompt: "Review my React component for accessibility issues" },
      { icon: Bot, label: "Explain an error", prompt: "Explain this hydration error in Next.js" },
      { icon: Check, label: "Write unit tests", prompt: "Write unit tests for a form validation function" },
    ],
  },
  design: {
    label: "Design", heading: "What should we design?", placeholder: "Describe what you want to design...",
    suggestions: [
      { icon: Palette, label: "Better empty state", prompt: "Design a better empty state for a projects page" },
      { icon: LayoutGrid, label: "Fix card spacing", prompt: "Fix spacing on cards in a dashboard layout" },
      { icon: PanelLeft, label: "Audit mobile nav", prompt: "Audit a mobile navigation that feels cramped" },
      { icon: Sparkles, label: "Suggest a palette", prompt: "Suggest a calm neutral palette with one accent" },
    ],
  },
}

const ARTIFACTS = [
  { title: "Pricing page", type: "React", age: "2h ago" },
  { title: "Onboarding email", type: "Document", age: "Yesterday" },
  { title: "Usage dashboard", type: "HTML", age: "Monday" },
  { title: "Brand palette", type: "Design", age: "Last week" },
]

function craft(prompt: string, mode: Mode, atts: ChatAttachment[]): { think: string; text: string } {
  const p = prompt.toLowerCase()
  if (atts.some((a) => a.id === "linear")) {
    return {
      think: "Reading the linked Linear project, grouping issues by theme, then condensing them into three pillars.",
      text: "Your agent project brings creating, managing and deploying AI agents into one place, built on three pillars:\n\n### 1. Agent creation and setup\nSimple flows for defining goals, capabilities and limits.\n\n### 2. Knowledge and data\nConnects documents, APIs and internal tools for accurate context.\n\n### 3. Execution and monitoring\nLive view of tasks, errors and activity logs.",
    }
  }
  if (mode === "code" || /\b(code|hook|react|function|component|error|test)\b/.test(p)) {
    return {
      think: "Choosing the smallest API that solves it, then checking cleanup and typing.",
      text: `Here is a small, typed hook that waits for the value to settle before updating:\n\n${FENCE}ts\nimport { useEffect, useState } from "react"\n\nexport function useDebouncedValue<T>(value: T, delay = 300) {\n  const [debounced, setDebounced] = useState(value)\n\n  useEffect(() => {\n    const id = setTimeout(() => setDebounced(value), delay)\n    return () => clearTimeout(id)\n  }, [value, delay])\n\n  return debounced\n}\n${FENCE}\n\nA few notes:\n- The cleanup cancels the pending timer, so fast typing never fires stale updates.\n- Keep \`delay\` stable, or wrap it in \`useMemo\` if it is computed.\n- Pair it with an effect that fetches on the debounced value.`,
    }
  }
  if (mode === "design" || /\b(design|layout|spacing|empty|palette|mobile|nav)\b/.test(p)) {
    return {
      think: "Looking at hierarchy first, then spacing rhythm, then states.",
      text: "Here is what I would change first:\n\n### Fix the rhythm\n- Use one spacing step inside cards (16px) and a larger one between them (24px).\n- Align the title baseline across cards so rows read as a set.\n\n### Give emptiness a next step\n- Replace the blank area with one sentence and one primary action.\n- Keep the illustration small and neutral so the button stays the focus.\n\n### Check small screens\n- Keep tap targets at 44px and collapse secondary actions into a menu.",
    }
  }
  if (mode === "agent") {
    return {
      think: "Breaking the task into steps the agent can run and verify.",
      text: `On it. This is the plan I will run:\n\n1. Collect the relevant items and context.\n2. Group them by theme and flag anything stale.\n3. Draft a summary with owners and next steps.\n4. Pause for your review before anything is sent.\n\nI will post progress here. You can stop me at any point.`,
    }
  }
  const topic = prompt.length > 60 ? prompt.slice(0, 60).trim() + "…" : prompt
  return {
    think: "Working out what is being asked, then answering plainly with one concrete next step.",
    text: `Here is a clear starting point for "${topic}".\n\n### The short version\nStart with the outcome you want, list the two or three constraints that matter, and decide what done looks like.\n\n### Next step\n- Write the goal in one sentence.\n- Pick the smallest version you can ship this week.\n- Share it early and adjust.\n\nWant me to turn this into a checklist?`,
  }
}

function seed(title: string, group: Group, q: string, mode: Mode, project?: string, pinned?: boolean): Chat {
  const r = craft(q, mode, [])
  return {
    id: sid(), title, group, project, pinned, mode,
    messages: [
      { id: sid(), role: "user", content: q },
      { id: sid(), role: "assistant", content: r.text, think: r.think, thinkSecs: 2, status: "done" },
    ],
  }
}

const SEED_CHATS: Chat[] = [
  seed("Fix spacing on cards", "Today", "Fix spacing on cards in my dashboard layout", "design", "Growth Campaign"),
  seed("Need better empty state", "Today", "Design a better empty state for the projects page", "design"),
  seed("Update sidebar structure", "Yesterday", "Help me restructure the sidebar into clear groups", "chat", "Content Engine", true),
  seed("Mobile nav feels cramped", "Yesterday", "Audit my mobile navigation, it feels cramped", "design"),
  seed("Debounced search hook", "Previous 7 days", "Write a React hook for a debounced search input", "code"),
  seed("Weekly research summary", "Previous 7 days", "Draft a weekly summary of user research findings", "chat", "User Research"),
]

const MODE_OPTIONS: { value: Mode; label: string; icon: LucideIcon }[] = [
  { value: "chat", label: "Chat", icon: MessageSquare },
  { value: "agent", label: "Agent", icon: Zap },
  { value: "code", label: "Code", icon: Code },
  { value: "design", label: "Design", icon: Palette },
]

/* ── Main block ─────────────────────────────────────────────────────────── */

type OdiaChatProps = {
  /** Build the link the Share button copies. */
  shareUrl?: (chatId: string) => string
  className?: string
}

export default function OdiaChat({ shareUrl = (id) => `https://odiaui.xyz/chat/${id}`, className }: OdiaChatProps) {
  const [chats, setChats] = React.useState<Chat[]>(SEED_CHATS)
  const [activeId, setActiveId] = React.useState<string | null>(null)
  const [view, setView] = React.useState<"chat" | "artifacts">("chat")
  const [mode, setMode] = React.useState<Mode>("chat")
  const [model, setModel] = React.useState("odia-1")
  const [draft, setDraft] = React.useState("")
  const [atts, setAtts] = React.useState<ChatAttachment[]>([])
  const [web, setWeb] = React.useState(false)
  const [project, setProject] = React.useState<string | null>(null)
  const [sidebar, setSidebar] = React.useState(true)
  const [atBottom, setAtBottom] = React.useState(true)

  const inputRef = React.useRef<HTMLTextAreaElement>(null)
  const bottomRef = React.useRef<HTMLDivElement>(null)
  const stick = React.useRef(true)
  const cancels = React.useRef(new Map<string, () => void>())

  const active = chats.find((c) => c.id === activeId) ?? null
  const busy = !!active?.messages.some((m) => m.status === "thinking" || m.status === "streaming")
  const cfg = MODES[mode]

  const isDesktop = () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches
  React.useEffect(() => { if (!isDesktop()) setSidebar(false) }, [])
  React.useEffect(() => () => cancels.current.forEach((c) => c()), [])

  React.useEffect(() => {
    if (stick.current) bottomRef.current?.scrollIntoView({ block: "end" })
  }, [active?.messages, activeId])

  const patch = React.useCallback((chatId: string, msgId: string, p: Partial<ChatMessageData>) =>
    setChats((cs) => cs.map((c) => c.id !== chatId ? c : { ...c, messages: c.messages.map((m) => m.id === msgId ? { ...m, ...p } : m) })), [])

  const generate = (chatId: string, msgId: string, prompt: string, m: Mode, a: ChatAttachment[]) => {
    const { think, text } = craft(prompt, m, a)
    const ms = MODELS.find((x) => x.id === model)?.ms ?? 1600
    patch(chatId, msgId, { status: "thinking", content: "", feedback: null })
    let iv: number | undefined
    const t = window.setTimeout(() => {
      patch(chatId, msgId, { status: "streaming", think, thinkSecs: Math.max(1, Math.round(ms / 1000)) })
      let i = 0
      iv = window.setInterval(() => {
        const next = text.indexOf(" ", i + 2)
        i = next === -1 ? text.length : next
        if (i >= text.length) {
          window.clearInterval(iv)
          cancels.current.delete(msgId)
          patch(chatId, msgId, { content: text, status: "done" })
        } else patch(chatId, msgId, { content: text.slice(0, i) })
      }, 28)
    }, ms)
    cancels.current.set(msgId, () => { window.clearTimeout(t); window.clearInterval(iv) })
  }

  const send = () => {
    const text = draft.trim()
    if ((!text && !atts.length) || busy) return
    const userMsg: ChatMessageData = { id: uid(), role: "user", content: text || "Please take a look at the attached context.", attachments: atts }
    const bot: ChatMessageData = { id: uid(), role: "assistant", content: "", status: "thinking" }
    let id = activeId
    if (!id) {
      id = uid()
      const title = (text || atts[0]?.name || "New chat").slice(0, 38)
      const chat: Chat = { id, title: title.length >= 38 ? title.trim() + "…" : title, group: "Today", project: project ?? undefined, mode, messages: [userMsg, bot] }
      setChats((cs) => [chat, ...cs])
      setActiveId(id)
    } else setChats((cs) => cs.map((c) => c.id === id ? { ...c, messages: [...c.messages, userMsg, bot] } : c))
    setView("chat"); setDraft(""); setAtts([]); stick.current = true
    generate(id, bot.id, userMsg.content, mode, userMsg.attachments ?? [])
  }

  const stop = () => {
    active?.messages.forEach((m) => {
      if (m.status !== "thinking" && m.status !== "streaming") return
      cancels.current.get(m.id)?.(); cancels.current.delete(m.id)
      patch(active.id, m.id, { status: "done", thinkSecs: m.thinkSecs ?? 1, content: m.content || "Stopped before a response was written." })
    })
  }

  const regenerate = () => {
    if (!active || busy) return
    const i = active.messages.length - 1
    const prev = active.messages[i - 1]
    if (prev?.role === "user") { stick.current = true; generate(active.id, active.messages[i].id, prev.content, active.mode, prev.attachments ?? []) }
  }

  const newChat = React.useCallback(() => {
    setActiveId(null); setView("chat"); setProject(null); setDraft(""); setAtts([]); stick.current = true
    if (!window.matchMedia("(min-width: 768px)").matches) setSidebar(false)
    window.setTimeout(() => inputRef.current?.focus(), 0)
  }, [])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); newChat() }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [newChat])

  const openChat = (id: string) => {
    const c = chats.find((x) => x.id === id)
    if (!c) return
    setActiveId(c.id); setMode(c.mode); setView("chat"); stick.current = true
  }
  const openProject = (name: string) => { newChat(); setProject(name) }
  const removeChat = (id: string) => {
    // Stop any reply still being written for this chat so timers do not outlive it.
    chats.find((c) => c.id === id)?.messages.forEach((m) => { cancels.current.get(m.id)?.(); cancels.current.delete(m.id) })
    setChats((cs) => cs.filter((c) => c.id !== id))
    if (activeId === id) setActiveId(null)
  }

  const logo = <ChatLogo className="size-4" />
  const input = (side: "top" | "bottom") => (
    <ChatInput
      value={draft} onValueChange={setDraft} onSend={send} onStop={stop} busy={busy}
      placeholder={active ? "Reply..." : project ? `Ask in ${project}...` : cfg.placeholder}
      attachments={atts} onAttachmentsChange={setAtts}
      models={MODELS} model={model} onModelChange={setModel}
      webSearch={web} onWebSearchChange={setWeb}
      logo={logo} menuSide={side} inputRef={inputRef}
    />
  )

  return (
    <div className={cn("flex h-dvh w-full gap-2 overflow-hidden bg-muted p-2 text-foreground md:gap-3 md:p-3", className)}>
      <ChatSidebar
        open={sidebar} onOpenChange={setSidebar}
        brand={{ logo: <ChatLogo className="size-6" />, name: "Odia", tagline: "Culture & Heritage" }}
        chats={chats} activeChatId={view === "chat" ? activeId : null}
        onSelectChat={openChat} onNewChat={newChat} newChatActive={!active && view === "chat"} newChatShortcut="⌘K"
        onRenameChat={(id, title) => setChats((cs) => cs.map((c) => c.id === id ? { ...c, title } : c))}
        onPinChat={(id, pinned) => setChats((cs) => cs.map((c) => c.id === id ? { ...c, pinned } : c))}
        onDeleteChat={removeChat}
        projects={PROJECTS.map((name) => ({ id: name, name, count: chats.filter((c) => c.project === name).length }))}
        activeProjectId={project} onSelectProject={openProject}
        nav={[{ id: "artifacts", label: "Artifacts", icon: LayoutGrid, active: view === "artifacts", onSelect: () => setView("artifacts") }]}
        user={{ name: "Ananya Das", plan: "Pro plan" }}
        userMenu={(close) => (<><ChatMenuItem icon={Settings} onClick={close}>Settings</ChatMenuItem><ChatMenuItem icon={LogOut} onClick={close}>Sign out</ChatMenuItem></>)}
      />

      <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border bg-background">
        <ChatHeader
          sidebarOpen={sidebar} onOpenSidebar={() => setSidebar(true)}
          title={view === "artifacts" ? "Artifacts" : undefined}
          actions={active && view === "chat" ? <ChatShareButton url={shareUrl(active.id)} /> : null}
        />

        {view === "artifacts" ? (
          <div className={cn("mx-auto w-full max-w-3xl flex-1 overflow-y-auto px-4 pb-10 pt-16", chatScrollbar)}>
            <div className="grid gap-4 sm:grid-cols-2">
              {ARTIFACTS.map((a) => (
                <Card key={a.title} variant="layered" className="transition-shadow hover:shadow-md">
                  <div className="grid aspect-[16/9] place-items-center rounded-xl bg-muted text-muted-foreground mx-4"><LayoutGrid className="size-6" /></div>
                  <CardHeader className="gap-0.5">
                    <CardTitle className="text-sm">{a.title}</CardTitle>
                    <CardDescription className="text-xs">{a.type}, edited {a.age}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button variant="secondary" size="sm" className="flex-1">Open</Button>
                    <Button variant="ghost" size="sm" className="flex-1">Duplicate</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        ) : !active ? (
          <div className={cn("flex flex-1 flex-col items-center justify-center overflow-y-auto px-4 pb-16 pt-14", chatScrollbar)}>
            <ChatWelcome
              heading={cfg.heading}
              logo={<ChatLogo className="size-6" />}
              header={
                <>
                  <ChatModeSwitcher options={MODE_OPTIONS} value={mode} onValueChange={setMode} />
                  {project && (
                    <button onClick={() => setProject(null)} className="flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs text-muted-foreground hover:bg-accent">
                      {project}<span aria-hidden>×</span><span className="sr-only">Clear project</span>
                    </button>
                  )}
                </>
              }
              suggestions={cfg.suggestions}
              onSuggestion={(s) => { setDraft(s.prompt); inputRef.current?.focus() }}
            >
              {input("bottom")}
            </ChatWelcome>
          </div>
        ) : (
          <>
            <div className="relative min-h-0 flex-1">
              <div
                className={cn("h-full overflow-y-auto", chatScrollbar)}
                onScroll={(e) => {
                  const el = e.currentTarget
                  const near = el.scrollHeight - el.scrollTop - el.clientHeight < 80
                  stick.current = near; setAtBottom(near)
                }}
              >
                <div className="mx-auto max-w-2xl space-y-8 px-4 pb-8 pt-16">
                  {active.messages.map((m, i) => m.role === "user"
                    ? <ChatUserMessage key={m.id} message={m} />
                    : <ChatAssistantMessage key={m.id} message={m} logo={<ChatLogo className="size-5" />} isLast={i === active.messages.length - 1}
                        onRegenerate={regenerate}
                        onFeedback={(f) => patch(active.id, m.id, { feedback: m.feedback === f ? null : f })} />)}
                  <div ref={bottomRef} />
                </div>
              </div>
              <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-background via-background/60 to-transparent transition-opacity duration-200", atBottom && "opacity-0")} />
              {!atBottom && (
                <Button variant="outline" size="icon-sm" shape="pill" className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 shadow-md" aria-label="Scroll to latest"
                  onClick={() => { stick.current = true; bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }) }}>
                  <ChevronDown />
                </Button>
              )}
            </div>
            <div className="mx-auto w-full max-w-2xl shrink-0 px-4 pb-3">
              {input("top")}
              <p className="pt-2 text-center text-xs text-muted-foreground">Odia can make mistakes. Check important information.</p>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
