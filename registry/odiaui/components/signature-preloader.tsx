"use client"

import * as React from "react"
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"
import { Signature, type SignatureOptions, type SignatureSource } from "@/components/ui/signature"

const CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1]

interface PreloaderOptions extends Omit<SignatureOptions, "progress" | "className" | "onComplete"> {
  /** Keeps the loader open while true, for your own data fetching */
  loading?: boolean
  /** Also wait for the window load event */
  waitForLoad?: boolean
  /** Seconds to rest on the finished signature */
  hold?: number
  /** Click or press a key to lift the curtain */
  skippable?: boolean
  showProgress?: boolean
  exit?: "curtain" | "fade"
  /** Colors and background, for example "bg-white text-black" */
  className?: string
  signatureClassName?: string
  onComplete?: () => void
}

export type SignaturePreloaderProps = SignatureSource & PreloaderOptions

export function SignaturePreloader({
  loading = false,
  waitForLoad = true,
  hold = 0.35,
  skippable = true,
  showProgress = false,
  exit = "curtain",
  className,
  signatureClassName,
  onComplete,
  ...signature
}: SignaturePreloaderProps) {
  const reduced = useReducedMotion()
  const progress = useMotionValue(0)
  const [written, setWritten] = React.useState(false)
  const [rested, setRested] = React.useState(false)
  const [pageLoaded, setPageLoaded] = React.useState(!waitForLoad)
  const [skipped, setSkipped] = React.useState(false)
  const visible = !skipped && !(rested && pageLoaded && !loading)
  const curtain = exit === "curtain" && !reduced

  React.useEffect(() => {
    if (!waitForLoad || document.readyState === "complete") return setPageLoaded(true)
    const done = () => setPageLoaded(true)
    window.addEventListener("load", done, { once: true })
    return () => window.removeEventListener("load", done)
  }, [waitForLoad])

  React.useEffect(() => {
    if (!written) return
    const timer = setTimeout(() => setRested(true), hold * 1000)
    return () => clearTimeout(timer)
  }, [written, hold])

  React.useEffect(() => {
    if (!visible) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const skip = (e: KeyboardEvent) => {
      if (skippable && ["Escape", "Enter", " "].includes(e.key)) {
        e.preventDefault()
        setSkipped(true)
      }
    }
    window.addEventListener("keydown", skip)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", skip)
    }
  }, [visible, skippable])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading"
          onClick={() => skippable && setSkipped(true)}
          className={cn(
            "fixed inset-0 z-50 flex items-center justify-center bg-[#0c0e12] text-[#f4f1ff]",
            skippable && "cursor-pointer",
            className
          )}
          exit={curtain ? { y: "-100%" } : { opacity: 0 }}
          transition={{ duration: curtain ? 0.9 : 0.35, ease: CURTAIN }}
        >
          <motion.div
            className={cn("flex w-[min(70vw,520px)] flex-col items-center gap-8", signatureClassName)}
            exit={curtain ? { y: 120, opacity: 0 } : undefined}
            transition={{ duration: 0.7, ease: CURTAIN }}
          >
            <Signature {...signature} progress={progress} onComplete={() => setWritten(true)} />
            {showProgress && (
              <span className="relative h-px w-32 overflow-hidden">
                <span className="absolute inset-0 bg-current opacity-15" />
                <motion.span className="absolute inset-0 origin-left bg-current" style={{ scaleX: progress }} />
              </span>
            )}
          </motion.div>

          {/* The trailing curve. It inherits the panel background. */}
          {curtain && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 top-[calc(100%-1px)] bg-inherit [border-radius:0_0_50%_50%/0_0_100%_100%]"
              initial={{ height: "0vh" }}
              exit={{ height: ["0vh", "10vh", "0vh"] }}
              transition={{ duration: 0.9, ease: CURTAIN }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default SignaturePreloader
