import type * as React from "react"

import { cn } from "@/lib/utils"

interface EmptyStateProps {
  title: string
  description: string
  action?: React.ReactNode
  className?: string
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl bg-surface-subtle px-6 py-16 text-center",
        className
      )}
    >
      <h3 className="font-display text-3xl font-semibold text-primary">
        {title}
      </h3>
      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {action ? <div className="mt-7">{action}</div> : null}
    </div>
  )
}
