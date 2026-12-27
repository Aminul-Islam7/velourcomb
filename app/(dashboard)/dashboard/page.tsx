import type { Appointment, CustomerDashboardStats } from "@/lib/types/api"
import { formatAppointmentDate, formatUsd, getFirstName } from "@/lib/format"
import { getServerJwtToken, requireSession } from "@/lib/session"

import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import Link from "next/link"
import type { Metadata } from "next"
import { StatusBadge } from "@/components/shared/status-badge"
import { apiRequest } from "@/lib/api"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Dashboard",
}

export default async function CustomerDashboardPage() {
  const session = await requireSession("/dashboard")
  if (session.user.role === "admin") {
    redirect("/dashboard/admin")
  }

  const token = await getServerJwtToken()
  let stats: CustomerDashboardStats | null = null
  let appointments: Appointment[] = []
  let error: string | null = null

  try {
    ;[stats, appointments] = await Promise.all([
      apiRequest<CustomerDashboardStats>("/api/dashboard/stats", {
        token,
        cache: "no-store",
      }),
      apiRequest<Appointment[]>("/api/appointments", {
        token,
        cache: "no-store",
      }),
    ])
  } catch (err) {
    console.error("Failed to load customer dashboard:", err)
    error = "Could not load your dashboard right now. Please refresh shortly."
  }

  const nextPayable = appointments.find(
    (item) => item.status === "confirmed" && item.paymentStatus === "unpaid"
  )

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-primary sm:text-5xl">
            Welcome back, {getFirstName(session.user.name)}
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Track upcoming appointments, confirmations, and payment status.
          </p>
        </div>
        <Button
          size="lg"
          shape="pill"
          className="h-12 self-start px-7 sm:self-auto"
          render={<Link href="/services" />}
          nativeButton={false}
        >
          Book a treatment
        </Button>
      </div>

      {error ? (
        <ErrorPanel description={error} />
      ) : (
        <>
          {/* KPI Stats */}
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {[
              {
                label: "Total appointments",
                value: stats?.totalAppointments ?? 0,
              },
              {
                label: "Pending approval",
                value: stats?.pendingAppointments ?? 0,
              },
              { label: "Confirmed", value: stats?.confirmedAppointments ?? 0 },
              { label: "Cancelled", value: stats?.cancelledAppointments ?? 0 },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-card p-6 shadow-ambient"
              >
                <p className="text-xs font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <p className="mt-2 font-display text-5xl leading-none font-semibold text-primary tabular-nums">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Ready-to-pay spotlight */}
          {nextPayable ? (
            <div className="flex flex-col justify-between gap-5 rounded-xl bg-surface-subtle p-6 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="text-xs font-medium text-brand-accent-text">
                  Confirmed and ready for checkout
                </p>
                <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
                  {nextPayable.service?.title || "Salon treatment"}
                </h2>
                <p className="text-sm text-muted-foreground tabular-nums">
                  {formatAppointmentDate(nextPayable.appointmentDate)} at{" "}
                  {nextPayable.timeSlot} — {formatUsd(nextPayable.servicePrice)}
                </p>
              </div>
              <Button
                size="lg"
                shape="pill"
                className="h-12 shrink-0 px-7"
                render={<Link href="/dashboard/appointments" />}
                nativeButton={false}
              >
                Pay now
              </Button>
            </div>
          ) : null}

          {/* Recent Appointments */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-semibold text-primary">
                Recent appointments
              </h2>
              {appointments.length > 0 ? (
                <Link
                  href="/dashboard/appointments"
                  className="text-sm font-medium text-brand-accent-text underline-offset-4 hover:underline"
                >
                  View all
                </Link>
              ) : null}
            </div>

            {appointments.length === 0 ? (
              <EmptyState
                title="No appointments yet"
                description="Browse our six categories and reserve your first appointment online."
                action={
                  <Button
                    size="lg"
                    shape="pill"
                    render={<Link href="/services" />}
                    nativeButton={false}
                  >
                    Explore treatments
                  </Button>
                }
              />
            ) : (
              <div className="divide-y divide-border rounded-xl bg-card shadow-ambient">
                {appointments.slice(0, 5).map((item) => (
                  <div
                    key={item._id}
                    className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="truncate font-medium text-primary">
                        {item.service?.title || "Salon treatment"}
                      </p>
                      <p className="text-sm text-muted-foreground tabular-nums">
                        {formatAppointmentDate(item.appointmentDate)} at{" "}
                        {item.timeSlot}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-sm font-semibold text-primary tabular-nums">
                        {formatUsd(item.servicePrice)}
                      </span>
                      <StatusBadge status={item.status} />
                      <StatusBadge status={item.paymentStatus} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
