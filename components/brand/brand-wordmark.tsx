import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const wordmarkVariants = cva(
  "inline-flex items-baseline gap-[0.22em] font-display leading-none font-semibold tracking-[-0.02em] whitespace-nowrap text-primary select-none",
  {
    variants: {
      size: {
        sm: "text-xl",
        md: "text-2xl md:text-[28px]",
        lg: "text-3xl sm:text-[34px]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

interface BrandWordmarkProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof wordmarkVariants> {
  accentClassName?: string
}

export function BrandWordmark({
  className,
  accentClassName,
  size = "md",
  ...props
}: BrandWordmarkProps) {
  return (
    <span className={cn(wordmarkVariants({ size }), className)} {...props}>
      <span>Velour</span>
      <span
        className={cn("font-medium text-brand-accent italic", accentClassName)}
      >
        &amp;
      </span>
      <span>Comb</span>
    </span>
  )
}
