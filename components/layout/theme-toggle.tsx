"use client"

import * as React from "react"
import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const emptySubscribe = () => () => {}

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const isDark = mounted && resolvedTheme === "dark"

  function handleToggle() {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleToggle}
            aria-label={
              mounted
                ? isDark
                  ? "Switch to light theme"
                  : "Switch to dark theme"
                : "Toggle color theme"
            }
            className={className}
          />
        }
      >
        <SunIcon className="hidden size-[18px] dark:block" aria-hidden="true" />
        <MoonIcon
          className="block size-[18px] dark:hidden"
          aria-hidden="true"
        />
      </TooltipTrigger>
      <TooltipContent>
        {mounted
          ? isDark
            ? "Light mode (D)"
            : "Dark mode (D)"
          : "Toggle theme (D)"}
      </TooltipContent>
    </Tooltip>
  )
}
