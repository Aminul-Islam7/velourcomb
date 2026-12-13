"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { resolvedTheme } = useTheme()

  return (
    <Sonner
      theme={
        (resolvedTheme === "dark" ? "dark" : "light") as ToasterProps["theme"]
      }
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4 text-status-confirmed-fg" />
        ),
        info: <InfoIcon className="size-4 text-brand-accent-text" />,
        warning: (
          <TriangleAlertIcon className="size-4 text-status-pending-fg" />
        ),
        error: <OctagonXIcon className="size-4 text-status-cancelled-fg" />,
        loading: (
          <Loader2Icon className="size-4 animate-spin text-muted-foreground" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "0.75rem",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast shadow-ambient-hover",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
