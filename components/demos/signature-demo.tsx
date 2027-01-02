"use client"

import * as React from "react"

import { Signature } from "@/registry/odiaui/components/signature"

export function SignatureDemo() {
  const [run, setRun] = React.useState(0)

  return (
    <div className="flex w-full flex-col items-center gap-10 p-10">
      {/* Default: the hand traced signature */}
      <Signature key={`art-${run}`} className="max-w-md" />

      {/* Your own text: put the font in public/fonts */}
      <Signature
        key={`font-${run}`}
        text="Your Name"
        fontUrl="/fonts/raustila-Regular.ttf"
        duration={3}
        className="max-w-md text-blue-600"
      />

      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="cursor-pointer rounded-full border border-current px-5 py-2 text-sm font-semibold"
      >
        Replay
      </button>
    </div>
  )
}
