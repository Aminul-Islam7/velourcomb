"use client"

import * as React from "react"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import { TableRowsSkeleton } from "@/components/shared/page-skeletons"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { apiRequest } from "@/lib/api"
import { getClientJwtToken } from "@/lib/auth-client"
import { formatAppointmentDate, formatUsd } from "@/lib/format"
import type { Appointment } from "@/lib/types/api"

type StatusFilter = "all" | "pending" | "confirmed" | "cancelled"

export function AdminAppointmentsView() {
  const [appointments, setAppointments] = React.useState<Appointment[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [tab, setTab] = React.useState<StatusFilter>("all")
  const [updatingId, setUpdatingId] = React.useState<string | null>(null)
  const [cancelTarget, setCancelTarget] = React.useState<Appointment | null>(
    null
  )

  const loadAppointments = React.useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const token = await getClientJwtToken()
      if (!token) {
        setError("Session expired. Please log in again.")
        return
      }
      const data = await apiRequest<Appointment[]>("/api/appointments", {
        token,
      })
      setAppointments(data)
    } catch (err) {
      console.error("Failed to fetch admin appointments:", err)
      setError("Could not load appointments right now.")
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    let active = true
    getClientJwtToken()
      .then((token) => {
        if (!token) {
          throw new Error("Session expired. Please log in again.")
        }
        return apiRequest<Appointment[]>("/api/appointments", { token })
      })
      .then((data) => {
        if (active) setAppointments(data)
      })
      .catch((err) => {
        console.error("Failed to fetch admin appointments:", err)
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load appointments right now."
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  async function updateStatus(
    id: string,
    status: "confirmed" | "cancelled"
  ) {
    setUpdatingId(id)
    try {
      const token = await getClientJwtToken()
      if (!token) return
      await apiRequest(`/api/appointments/${id}/status`, {
        method: "PATCH",
        token,
        body: { status },
      })
      setAppointments((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      )
      setCancelTarget(null)
      toast.success(`Appointment ${status}`)
    } catch (err) {
      console.error("Admin status update failed:", err)
      toast.error(
        err instanceof Error
          ? err.message
          : "Could not update appointment status."
      )
    } finally {
      setUpdatingId(null)
    }
  }

  const filtered =
    tab === "all"
      ? appointments
      : appointments.filter((item) => item.status === tab)

  return (
    <div className="space-y-6">
      <Tabs
        value={tab}
        onValueChange={(value) => setTab(value as StatusFilter)}
      >
        <TabsList>
          <TabsTrigger value="all">All ({appointments.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>
      </Tabs>

      {loading ? (
        <TableRowsSkeleton rows={5} />
      ) : error ? (
        <ErrorPanel
          description={error}
          action={
            <Button
              variant="outline"
              shape="pill"
              onClick={() => void loadAppointments()}
            >
              Retry
            </Button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No appointments found"
          description="No customer bookings match the selected status filter."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-card shadow-ambient">
          {/* Mobile Stacked List */}
          <div className="divide-y divide-border md:hidden">
            {filtered.map((item) => (
              <div key={item._id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-primary">
                      {item.service?.title || "Salon treatment"}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {item.customer?.name || "Customer"}
                      {item.customer?.email ? ` · ${item.customer.email}` : ""}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold text-primary tabular-nums">
                    {formatUsd(item.servicePrice)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {formatAppointmentDate(item.appointmentDate)} ·{" "}
                  {item.timeSlot}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={item.status} />
                    <StatusBadge status={item.paymentStatus} />
                  </div>
                  <div className="inline-flex items-center gap-2">
                    {item.status === "pending" ? (
                      <Button
                        type="button"
                        size="xs"
                        shape="pill"
                        disabled={updatingId === item._id}
                        onClick={() => void updateStatus(item._id, "confirmed")}
                      >
                        Confirm
                      </Button>
                    ) : null}
                    {item.status === "pending" ||
                    item.status === "confirmed" ? (
                      <Button
                        type="button"
                        variant="destructive"
                        size="xs"
                        shape="pill"
                        disabled={updatingId === item._id}
                        onClick={() => setCancelTarget(item)}
                      >
                        Cancel
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Treatment</TableHead>
                  <TableHead>Date &amp; time</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Booking</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow key={item._id}>
                    <TableCell>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-primary">
                          {item.customer?.name || "Customer"}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {item.customer?.email || ""}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate font-medium text-primary">
                      {item.service?.title || "Salon treatment"}
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      <div>{formatAppointmentDate(item.appointmentDate)}</div>
                      <div className="text-xs">{item.timeSlot}</div>
                    </TableCell>
                    <TableCell className="font-semibold text-primary tabular-nums">
                      {formatUsd(item.servicePrice)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={item.status} />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={item.paymentStatus} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-2">
                        {item.status === "pending" ? (
                          <Button
                            type="button"
                            size="xs"
                            shape="pill"
                            disabled={updatingId === item._id}
                            onClick={() =>
                              void updateStatus(item._id, "confirmed")
                            }
                          >
                            Confirm
                          </Button>
                        ) : null}
                        {item.status === "pending" ||
                        item.status === "confirmed" ? (
                          <Button
                            type="button"
                            variant="destructive"
                            size="xs"
                            shape="pill"
                            disabled={updatingId === item._id}
                            onClick={() => setCancelTarget(item)}
                          >
                            Cancel
                          </Button>
                        ) : null}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onOpenChange={(open) => {
          if (!open) setCancelTarget(null)
        }}
        title="Cancel customer appointment?"
        description="This marks the booking as cancelled and frees up the time slot."
        confirmLabel="Cancel booking"
        destructive
        loading={Boolean(cancelTarget && updatingId === cancelTarget._id)}
        onConfirm={() => {
          if (cancelTarget) return updateStatus(cancelTarget._id, "cancelled")
        }}
      />
    </div>
  )
}
