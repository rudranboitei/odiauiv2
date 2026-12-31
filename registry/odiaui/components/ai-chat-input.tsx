"use client"

import * as React from "react"
import { Select } from "@base-ui/react/select"
import { cn } from "@/lib/utils"

export type ChatSubmit = {
  text: string
  model: string
  effort: string
  webSearch: boolean
  files: File[]
}

export type AIChatInputProps = {
  models?: string[]
  efforts?: string[]
  defaultModel?: string
  defaultEffort?: string
  value?: string
  onValueChange?: (value: string) => void
  streaming?: boolean
  onStop?: () => void
  placeholder?: string
  accept?: string
  maxFiles?: number
  onSubmit?: (data: ChatSubmit) => void
  className?: string
}

const Svg = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round"
    strokeLinejoin="round" aria-hidden className="size-4 shrink-0" {...p} />
)
const Clip = () => <Svg><path d="m21 11.5-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9" /></Svg>
const Globe = () => <Svg><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" /></Svg>
const Send = () => <Svg strokeWidth={2.2}><path d="M12 19V5M5 12l7-7 7 7" /></Svg>
const Stop = () => <Svg fill="currentColor" stroke="none"><rect x="7" y="7" width="10" height="10" rx="2" /></Svg>
const X = () => <Svg className="size-3" strokeWidth={2.2}><path d="M6 6l12 12M18 6 6 18" /></Svg>
const Chev = () => <Svg className="size-3 opacity-60" strokeWidth={2.2}><path d="m6 9 6 6 6-6" /></Svg>
const FileIcon = () => <Svg className="size-3.5"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /></Svg>

function Picker({ value, onChange, items, label }: {
  value: string; onChange: (v: string) => void; items: string[]; label: string
}) {
  return (
    <Select.Root value={value} onValueChange={(v) => onChange(v as string)}>
      <Select.Trigger aria-label={label}
        className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 data-[popup-open]:bg-muted">
        <Select.Value />
        <Select.Icon><Chev /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6} align="end" className="z-50">
          <Select.Popup className="min-w-28 rounded-xl border border-border bg-popover p-1 text-sm text-popover-foreground shadow-lg">
            {items.map((m) => (
              <Select.Item key={m} value={m}
                className="cursor-default rounded-lg px-3 py-1.5 outline-none data-[highlighted]:bg-muted data-[selected]:font-semibold">
                <Select.ItemText>{m}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}

const size = (b: number) => (b < 1024 ** 2 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 ** 2).toFixed(1)} MB`)

export function AIChatInput({
  models = ["GPT-5", "Claude Sonnet", "Gemini Pro"],
  efforts = ["Low", "Medium", "High"],
  defaultModel, defaultEffort = "Medium",
  value, onValueChange,
  streaming = false, onStop,
  placeholder = "Ask anything...",
  accept, maxFiles = 10, onSubmit, className,
}: AIChatInputProps) {
  const [innerText, setInnerText] = React.useState("")
  const text = value ?? innerText
  const setText = React.useCallback((next: string) => {
    if (value === undefined) setInnerText(next)
    onValueChange?.(next)
  }, [value, onValueChange])
  const [files, setFiles] = React.useState<File[]>([])
  const [model, setModel] = React.useState(defaultModel ?? models[0])
  const [effort, setEffort] = React.useState(defaultEffort)
  const [web, setWeb] = React.useState(false)
  const [drag, setDrag] = React.useState(false)
  const area = React.useRef<HTMLTextAreaElement>(null)
  const picker = React.useRef<HTMLInputElement>(null)
  const depth = React.useRef(0)

  React.useEffect(() => {
    const el = area.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
  }, [text])

  const add = (list: FileList | File[] | null) => {
    if (!list) return
    setFiles((prev) => [...prev, ...Array.from(list)].slice(0, maxFiles))
  }
  const canSend = text.trim().length > 0 || files.length > 0
  const send = () => {
    if (streaming || !canSend) return
    onSubmit?.({ text: text.trim(), model, effort, webSearch: web, files })
    setText("")
    setFiles([])
  }

  return (
    <div
      className={cn("relative w-full max-w-2xl rounded-2xl border border-border bg-card p-2 shadow-xs transition-colors",
        drag && "border-ring", className)}
      onDragEnter={(e) => { e.preventDefault(); depth.current++; setDrag(true) }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={() => { if (--depth.current <= 0) { depth.current = 0; setDrag(false) } }}
      onDrop={(e) => { e.preventDefault(); depth.current = 0; setDrag(false); add(e.dataTransfer.files) }}
    >
      {files.length > 0 && (
        <ul className="flex flex-wrap gap-1.5 px-1 pt-1 pb-2">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex max-w-48 items-center gap-1.5 rounded-lg border border-border bg-muted/60 py-1 pr-1 pl-2 text-xs">
              <FileIcon />
              <span className="truncate">{f.name}</span>
              <span className="text-muted-foreground">{size(f.size)}</span>
              <button type="button" aria-label={`Remove ${f.name}`}
                onClick={() => setFiles((p) => p.filter((_, j) => j !== i))}
                className="grid size-5 place-items-center rounded-md text-muted-foreground hover:bg-background hover:text-foreground">
                <X />
              </button>
            </li>
          ))}
        </ul>
      )}

      <textarea
        ref={area} rows={1} value={text} placeholder={placeholder} aria-label={placeholder}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send() } }}
        onPaste={(e) => { if (e.clipboardData.files.length) add(e.clipboardData.files) }}
        className="block max-h-[200px] w-full resize-none bg-transparent px-2.5 py-2 text-[15px] outline-none placeholder:text-muted-foreground"
      />

      <div className="flex items-center gap-1 pt-1">
        <input ref={picker} type="file" multiple accept={accept} hidden
          onChange={(e) => { add(e.target.files); e.target.value = "" }} />
        <button type="button" aria-label="Attach files" onClick={() => picker.current?.click()}
          className="grid size-8 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50">
          <Clip />
        </button>
        <button type="button" aria-pressed={web} onClick={() => setWeb((v) => !v)}
          className={cn("flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50",
            web ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
          <Globe /> Search
        </button>

        <div className="ml-auto flex items-center gap-0.5">
          <Picker label="Effort" value={effort} onChange={setEffort} items={efforts} />
          <Picker label="Model" value={model} onChange={setModel} items={models} />
          {streaming ? (
            <button type="button" aria-label="Stop generating" onClick={onStop}
              className="ml-1 grid size-8 place-items-center rounded-full bg-foreground text-background outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-ring/50">
              <Stop />
            </button>
          ) : (
            <button type="button" aria-label="Send" disabled={!canSend} onClick={send}
              className="ml-1 grid size-8 place-items-center rounded-full bg-foreground text-background outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-ring/50 disabled:opacity-25">
              <Send />
            </button>
          )}
        </div>
      </div>

      {drag && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center rounded-2xl border-2 border-dashed border-ring bg-background/85 text-sm font-medium">
          Drop files to attach
        </div>
      )}
    </div>
  )
}

export default AIChatInput;
