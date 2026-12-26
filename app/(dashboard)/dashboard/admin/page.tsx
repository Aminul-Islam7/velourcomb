import Link from "next/link"
import type { Metadata } from "next"

import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { apiRequest } from "@/lib/api"
import { formatAppointmentDate, formatUsd } from "@/lib/format"
import { getServerJwtToken, requireAdminSession } from "@/lib/session"
import type { AdminDashboardStats, Appointment } from "@/lib/types/api"

export const metadata: Metadata = {
  title: "Admin Overview",
}

export default async function AdminDashboardPage() {
  await requireAdminSession()
  const token = await getServerJwtToken()

  let stats: AdminDashboardStats | null = null
  let appointments: Appointment[] = []
  let error: string | null = null

  try {
    ;[stats, appointments] = await Promise.all([
      apiRequest<AdminDashboardStats>("/api/dashboard/stats", {
        token,
        cache: "no-store",
      }),
      apiRequest<Appointment[]>("/api/appointments", {
        token,
        cache: "no-store",
      }),
    ])
  } catch (err) {
    console.error("Failed to fetch admin dashboard:", err)
    error = "Could not load studio overview stats right now."
  }

  const pendingQueue = appointments.filter((item) => item.status === "pending")

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-primary sm:text-5xl">
            Studio overview
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Monitor active treatments, incoming requests, customers, and
            verified payments.
          </p>
        </div>
        <Button
          size="lg"
          shape="pill"
          className="h-12 px-7 self-start sm:self-auto"
          render={<Link href="/dashboard/admin/services" />}
          nativeButton={false}
        >
          Manage services
        </Button>
      </div>

      {error ? (
        <ErrorPanel description={error} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              { label: "Total customers", value: stats?.totalCustomers ?? 0 },
              { label: "Active services", value: stats?.activeServices ?? 0 },
              {
                label: "Total appointments",
                value: stats?.totalAppointments ?? 0,
              },
              {
                label: "Pending approval",
                value: stats?.pendingAppointments ?? 0,
              },
              { label: "Confirmed", value: stats?.confirmedAppointments ?? 0 },
              {
                label: "Successful payments",
                value: stats?.totalSuccessfulPayments ?? 0,
              },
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

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-semibold text-primary">
                Pending approval
              </h2>
              <Link
                href="/dashboard/admin/appointments"
                className="text-sm font-medium text-brand-accent-text underline-offset-4 hover:underline"
              >
                Manage all
              </Link>
            </div>

            {pendingQueue.length === 0 ? (
              <EmptyState
                title="All caught up"
                description="No pending appointment requests are waiting for review right now."
              />
            ) : (
              <div className="divide-y divide-border rounded-xl bg-card shadow-ambient">
                {pendingQueue.slice(0, 6).map((item) => (
                  <div
                    key={item._id}
                    className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="truncate font-medium text-primary">
                        {item.service?.serviceName || "Salon treatment"}
                      </p>
                      <p className="text-sm text-muted-foreground tabular-nums">
                        {item.customer?.name || "Customer"} —{" "}
                        {formatAppointmentDate(item.appointmentDate)} at{" "}
                        {item.timeSlot}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-primary tabular-nums">
                        {formatUsd(item.servicePrice)}
                      </span>
                      <StatusBadge status={item.status} />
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
