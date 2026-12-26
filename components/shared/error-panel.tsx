import type * as React from "react"

import { cn } from "@/lib/utils"

interface ErrorPanelProps {
  title?: string
  description: string
  action?: React.ReactNode
  className?: string
}

export function ErrorPanel({
  title = "Unable to load this section",
  description,
  action,
  className,
}: ErrorPanelProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-xl bg-status-cancelled-bg/50 px-6 py-14 text-center",
        className
      )}
    >
      <h3 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  )
}
