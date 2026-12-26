import type { Metadata } from "next"

import { AdminAppointmentsView } from "@/components/admin/admin-appointments-view"
import { requireAdminSession } from "@/lib/session"

export const metadata: Metadata = {
  title: "Manage Appointments",
}

export default async function AdminAppointmentsPage() {
  await requireAdminSession()
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-primary sm:text-5xl">
          Manage appointments
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Confirm pending requests or cancel scheduled visits. Payment statuses
          update automatically via Stripe.
        </p>
      </div>
      <AdminAppointmentsView />
    </div>
  )
}
