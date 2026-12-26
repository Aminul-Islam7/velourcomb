import Link from "next/link"
import type { Metadata } from "next"
import { CheckCircle2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Payment Successful",
}

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id: sessionId } = await searchParams

  return (
    <section className="container flex min-h-[70svh] items-center justify-center py-20">
      <div className="mx-auto max-w-xl space-y-7 text-center">
        <div className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-status-confirmed-bg text-status-confirmed-fg">
          <CheckCircle2Icon className="size-8" aria-hidden="true" />
        </div>
        <h1 className="font-display text-5xl leading-[0.98] font-semibold tracking-[-0.02em] text-primary sm:text-6xl">
          Payment complete
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          Thank you for completing your checkout. Stripe is finalizing your
          payment confirmation, and your appointment status will show as Paid in
          your dashboard as soon as verification completes.
        </p>
        {sessionId ? (
          <p className="truncate rounded-xl bg-surface-subtle px-4 py-3 font-mono text-xs text-muted-foreground">
            Reference: {sessionId}
          </p>
        ) : null}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button
            size="lg"
            shape="pill"
            className="h-13 px-8 text-base"
            render={<Link href="/dashboard/appointments" />}
            nativeButton={false}
          >
            View appointments
          </Button>
          <Button
            variant="outline"
            size="lg"
            shape="pill"
            className="h-13 px-8 text-base"
            render={<Link href="/dashboard/transactions" />}
            nativeButton={false}
          >
            Payment history
          </Button>
        </div>
      </div>
    </section>
  )
}
