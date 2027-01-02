"use client"

import * as React from "react"

import { Signature } from "@/registry/odiaui/components/signature"
import { odiauiSignature } from "@/lib/odiaui-signature"

export function SignatureDemo() {
  const [run, setRun] = React.useState(0)

  return (
    <div className="flex w-full flex-col items-center gap-10 p-10">
      {/* Hand traced art, written in true pen order */}
      <Signature key={`art-${run}`} art={odiauiSignature} className="max-w-md" />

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
