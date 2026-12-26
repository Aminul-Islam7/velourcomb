"use client"

import * as React from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Loader2Icon, XCircleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { apiCheckout } from "@/lib/api"
import { getClientJwtToken } from "@/lib/auth-client"

export function PaymentCancelContent() {
  const searchParams = useSearchParams()
  const appointmentId = searchParams.get("appointment_id")
  const [retrying, setRetrying] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function handleRetry() {
    if (!appointmentId) return
    setError(null)
    setRetrying(true)
    try {
      const token = await getClientJwtToken()
      if (!token) {
        setError("Please log in to retry payment.")
        return
      }
      const url = await apiCheckout(appointmentId, token)
      window.location.href = url
    } catch (err) {
      console.error("Retry checkout failed:", err)
      setError(
        err instanceof Error
          ? err.message
          : "Could not restart Stripe Checkout. Try from your appointments page."
      )
    } finally {
      setRetrying(false)
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-7 text-center">
      <div className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-status-pending-bg text-status-pending-fg">
        <XCircleIcon className="size-8" aria-hidden="true" />
      </div>
      <h1 className="font-display text-5xl leading-[0.98] font-semibold tracking-[-0.02em] text-primary sm:text-6xl">
        Payment cancelled
      </h1>
      <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
        No charge was made. Your confirmed appointment remains reserved as
        unpaid, and you can finish checkout whenever you are ready.
      </p>
      {error ? (
        <div
          role="alert"
          className="rounded-xl bg-status-cancelled-bg px-4 py-3 text-sm font-medium text-status-cancelled-fg"
        >
          {error}
        </div>
      ) : null}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {appointmentId ? (
          <Button
            type="button"
            size="lg"
            shape="pill"
            disabled={retrying}
            className="h-13 px-8 text-base"
            onClick={() => void handleRetry()}
          >
            {retrying ? (
              <>
                <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
                <span>Redirecting...</span>
              </>
            ) : (
              "Try payment again"
            )}
          </Button>
        ) : null}
        <Button
          variant="outline"
          size="lg"
          shape="pill"
          className="h-13 px-8 text-base"
          render={<Link href="/dashboard/appointments" />}
          nativeButton={false}
        >
          Back to appointments
        </Button>
      </div>
    </div>
  )
}
