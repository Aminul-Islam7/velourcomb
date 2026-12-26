import type { Metadata } from "next"

import { CustomerAppointmentsView } from "@/components/dashboard/customer-appointments-view"

export const metadata: Metadata = {
  title: "My Appointments",
}

export default function CustomerAppointmentsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-primary sm:text-5xl">
          My appointments
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Cancel pending requests or complete Stripe Checkout for confirmed
          bookings.
        </p>
      </div>
      <CustomerAppointmentsView />
    </div>
  )
}
