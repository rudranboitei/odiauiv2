"use client"

import * as React from "react"

import { SignaturePreloader, type SignaturePreloaderProps } from "@/registry/odiaui/components/signature-preloader"

const VARIANTS: Record<string, SignaturePreloaderProps> = {
  Default: {},
  Light: { className: "bg-white text-[#0c0e12]", showProgress: true },
  Fade: { exit: "fade", duration: 1.8, className: "bg-blue-600 text-white" },
  "Custom text": { text: "Your Name", fontUrl: "/fonts/raustila-Regular.ttf" },
}

export function SignaturePreloaderDemo() {
  const [run, setRun] = React.useState<{ name: string; id: number } | null>(null)

  return (
    <div className="flex min-h-80 w-full flex-wrap items-center justify-center gap-3 p-10">
      {Object.keys(VARIANTS).map((name) => (
        <button
          key={name}
          type="button"
          onClick={() => setRun({ name, id: Date.now() })}
          className="cursor-pointer rounded-full border border-current px-5 py-2 text-sm font-semibold"
        >
          {name}
        </button>
      ))}
      {run && <SignaturePreloader key={run.id} {...VARIANTS[run.name]} />}
    </div>
  )
}
