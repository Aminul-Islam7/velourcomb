"use client"

import * as React from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    console.error("Unhandled route error:", error)
  }, [error])

  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="font-display text-4xl font-semibold text-primary sm:text-5xl">
        Something interrupted this view
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
        We could not finish loading this page. Try refreshing the view or head
        back to the studio home page.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button
          type="button"
          size="lg"
          shape="pill"
          className="h-12 px-8"
          onClick={() => reset()}
        >
          Try again
        </Button>
        <Button
          variant="outline"
          size="lg"
          shape="pill"
          className="h-12 px-8"
          render={<Link href="/" />}
          nativeButton={false}
        >
          Return home
        </Button>
      </div>
    </div>
  )
}
