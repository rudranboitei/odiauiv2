import * as React from "react"
import { cn } from "@/lib/utils"

export const spinnerVariants = [
  "default", "circle", "pinwheel", "circle-filled",
  "ellipsis", "ring", "bars", "infinite",
] as const
export type SpinnerVariant = (typeof spinnerVariants)[number]

const R = "indefinite"
const spin = (dur = "1s", from = 0) => (
  <animateTransform attributeName="transform" type="rotate" from={`${from} 12 12`}
    to={`${from + 360} 12 12`} dur={dur} repeatCount={R} />
)
const fade = (begin: string, dur = "1s") => (
  <animate attributeName="opacity" values="1;0.15" dur={dur} begin={begin} repeatCount={R} />
)
const ticks = (n: number, len: number, inner: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i * 360) / n
    return (
      <line key={i} x1="12" y1={12 - inner} x2="12" y2={12 - inner - len}
        transform={`rotate(${a} 12 12)`} opacity="0.15">
        {fade(`${(-1 + i / n).toFixed(3)}s`)}
      </line>
    )
  })

const shapes: Record<SpinnerVariant, React.ReactNode> = {
  default: <g strokeWidth="1.5" strokeLinecap="round">{ticks(8, 4, 5)}</g>,
  circle: (
    <g fill="none" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="8" opacity="0.15" />
      <path d="M12 4a8 8 0 0 1 8 8">{spin()}</path>
    </g>
  ),
  pinwheel: (
    <g stroke="none">
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d="M12 12 12 3.5a8.5 8.5 0 0 1 7.36 4.25Z" transform={`rotate(${i * 60} 12 12)`}
          opacity={i % 2 ? 0.45 : 1} />
      ))}
      <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="2s" repeatCount={R} />
    </g>
  ),
  "circle-filled": (
    <g fill="none" strokeWidth="3">
      <circle cx="12" cy="12" r="8" opacity="0.15" />
      <path d="M12 4a8 8 0 0 1 8 8" strokeLinecap="butt">{spin("0.9s")}</path>
    </g>
  ),
  ellipsis: (
    <g stroke="none">
      {[5, 12, 19].map((x, i) => (
        <circle key={x} cx={x} cy="12" r="2">
          <animate attributeName="cy" values="12;8;12;12" keyTimes="0;0.25;0.5;1" dur="1s"
            begin={`${i * 0.15}s`} repeatCount={R} />
        </circle>
      ))}
    </g>
  ),
  ring: (
    <g fill="none" strokeWidth="1.5" strokeDasharray="0.1 4.6" strokeLinecap="round">
      <circle cx="12" cy="12" r="8">{spin("3s")}</circle>
    </g>
  ),
  bars: (
    <g stroke="none">
      {[4, 8, 12, 16, 20].map((x, i) => (
        <rect key={x} x={x - 1.25} y="6" width="2.5" height="12" rx="0.5">
          <animate attributeName="height" values="12;5;12" dur="0.9s" begin={`${i * 0.1}s`} repeatCount={R} />
          <animate attributeName="y" values="6;9.5;6" dur="0.9s" begin={`${i * 0.1}s`} repeatCount={R} />
        </rect>
      ))}
    </g>
  ),
  infinite: (
    <g fill="none" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 12c2-2.7 3.6-4 5.3-4a4 4 0 0 1 0 8c-1.7 0-3.3-1.3-5.3-4s-3.6-4-5.3-4a4 4 0 0 0 0 8c1.7 0 3.3-1.3 5.3-4Z"
        opacity="0.15" />
      <path d="M12 12c2-2.7 3.6-4 5.3-4a4 4 0 0 1 0 8c-1.7 0-3.3-1.3-5.3-4s-3.6-4-5.3-4a4 4 0 0 0 0 8c1.7 0 3.3-1.3 5.3-4Z"
        pathLength="100" strokeDasharray="22 78">
        <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.6s" repeatCount={R} />
      </path>
    </g>
  ),
}

export type SpinnerProps = Omit<React.SVGProps<SVGSVGElement>, "ref"> & {
  variant?: SpinnerVariant
  size?: number
}

export function Spinner({ variant = "default", size = 24, className, ...props }: SpinnerProps) {
  return (
    <svg
      role="status" aria-label="Loading" viewBox="0 0 24 24" width={size} height={size}
      fill="currentColor" stroke="currentColor"
      className={cn("shrink-0 text-foreground", className)} {...props}
    >
      {shapes[variant]}
    </svg>
  )
}

export default Spinner;
