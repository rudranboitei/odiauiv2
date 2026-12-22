"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type SuggestionsProps = Omit<React.ComponentProps<"div">, "onSelect" | "children"> & {
  items: string[]
  onSelect: (value: string) => void
  disabled?: boolean
}

export function Suggestions({ items, onSelect, disabled, className, ...props }: SuggestionsProps) {
  const reduce = useReducedMotion()

  return (
    <div role="group" aria-label="Suggestions" className={cn("flex w-full flex-wrap gap-2", className)} {...props}>
      {items.map((item, index) => (
        <motion.div
          key={item}
          className="max-w-full"
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: Math.min(index, 6) * 0.04 }}
        >
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={() => onSelect(item)}
            className="h-auto min-h-8 max-w-full whitespace-normal py-1.5 text-left"
          >
            {item}
          </Button>
        </motion.div>
      ))}
    </div>
  )
}

export default Suggestions;
