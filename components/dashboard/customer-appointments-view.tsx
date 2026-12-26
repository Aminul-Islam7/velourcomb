"use client"

import * as React from "react"
import Link from "next/link"
import { Loader2Icon } from "lucide-react"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import { TableRowsSkeleton } from "@/components/shared/page-skeletons"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { apiCheckout, apiRequest } from "@/lib/api"
import { getClientJwtToken } from "@/lib/auth-client"
import {
  formatAppointmentDate,
  formatDuration,
  formatTimestamp,
  formatUsd,
} from "@/lib/format"
import type { Appointment } from "@/lib/types/api"

type StatusFilter = "all" | "pending" | "confirmed" | "cancelled"

export function CustomerAppointmentsView() {
  const [appointments, setAppointments] = React.useState<Appointment[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [tab, setTab] = React.useState<StatusFilter>("all")
  const [selected, setSelected] = React.useState<Appointment | null>(null)
  const [cancelTarget, setCancelTarget] = React.useState<Appointment | null>(
    null
  )
  const [cancelling, setCancelling] = React.useState(false)
  const [payingId, setPayingId] = React.useState<string | null>(null)
  const [actionError, setActionError] = React.useState<string | null>(null)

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
      console.error("Failed to fetch customer appointments:", err)
      setError("Could not load your appointments right now.")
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
        console.error("Failed to fetch customer appointments:", err)
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load your appointments right now."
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

  async function handleCancel() {
    if (!cancelTarget) return
    setCancelling(true)
    setActionError(null)
    try {
      const token = await getClientJwtToken()
      if (!token) {
        setActionError("Session expired. Please log in again.")
        return
      }
      await apiRequest(`/api/appointments/${cancelTarget._id}/status`, {
        method: "PATCH",
        token,
        body: { status: "cancelled" },
      })
      setAppointments((prev) =>
        prev.map((item) =>
          item._id === cancelTarget._id ? { ...item, status: "cancelled" } : item
        )
      )
      setCancelTarget(null)
      toast.success("Appointment cancelled")
    } catch (err) {
      console.error("Cancel appointment error:", err)
      setActionError(
        err instanceof Error
          ? err.message
          : "Could not cancel this appointment."
      )
    } finally {
      setCancelling(false)
    }
  }

  async function handlePayNow(appointmentId: string) {
    setPayingId(appointmentId)
    setActionError(null)
    try {
      const token = await getClientJwtToken()
      if (!token) {
        setActionError("Session expired. Please log in again.")
        return
      }
      const checkoutUrl = await apiCheckout(appointmentId, token)
      window.location.assign(checkoutUrl)
    } catch (err) {
      console.error("Checkout initiation failed:", err)
      setActionError(
        err instanceof Error ? err.message : "Could not open Stripe Checkout."
      )
      setPayingId(null)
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

      {actionError ? (
        <div
          role="alert"
          className="rounded-xl bg-status-cancelled-bg px-4 py-3 text-sm font-medium text-status-cancelled-fg"
        >
          {actionError}
        </div>
      ) : null}

      {loading ? (
        <TableRowsSkeleton rows={4} />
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
          title="No appointments here"
          description={
            tab === "all"
              ? "You have not requested any salon treatments yet."
              : `You have no ${tab} appointments right now.`
          }
          action={
            tab === "all" ? (
              <Button
                size="lg"
                shape="pill"
                render={<Link href="/services" />}
                nativeButton={false}
              >
                Browse services
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item._id}
              className="flex flex-col gap-5 rounded-xl bg-card p-5 shadow-ambient md:flex-row md:items-center"
            >
              <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg bg-surface-subtle md:w-36">
                {item.service?.image ? (
                  <img
                    src={item.service.image}
                    alt={item.service.serviceName}
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={item.status} />
                  <StatusBadge status={item.paymentStatus} />
                </div>
                <h2 className="font-display text-2xl font-semibold text-primary">
                  {item.service?.serviceName || "Salon treatment"}
                </h2>
                <p className="text-sm text-muted-foreground tabular-nums">
                  {formatAppointmentDate(item.appointmentDate)} at{" "}
                  {item.timeSlot}
                </p>
                <p className="text-base font-semibold text-primary tabular-nums">
                  {formatUsd(item.servicePrice)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 md:flex-col md:items-end">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelected(item)}
                >
                  Details
                </Button>
                {item.status === "pending" ? (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    shape="pill"
                    onClick={() => setCancelTarget(item)}
                  >
                    Cancel request
                  </Button>
                ) : null}
                {item.status === "confirmed" &&
                item.paymentStatus === "unpaid" ? (
                  <Button
                    type="button"
                    size="sm"
                    shape="pill"
                    disabled={payingId === item._id}
                    onClick={() => void handlePayNow(item._id)}
                  >
                    {payingId === item._id ? (
                      <>
                        <Loader2Icon
                          className="size-3.5 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Opening checkout...</span>
                      </>
                    ) : (
                      `Pay ${formatUsd(item.servicePrice)}`
                    )}
                  </Button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Details Dialog */}
      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-3xl font-semibold text-primary">
              {selected?.service?.serviceName || "Appointment details"}
            </DialogTitle>
            <DialogDescription>
              Requested {formatTimestamp(selected?.createdAt)}
            </DialogDescription>
          </DialogHeader>
          {selected ? (
            <div className="space-y-4 text-sm">
              <div className="flex flex-wrap gap-2">
                <StatusBadge status={selected.status} />
                <StatusBadge status={selected.paymentStatus} />
              </div>
              <dl className="grid grid-cols-2 gap-4 rounded-xl bg-surface-subtle p-4">
                <div>
                  <dt className="text-xs text-muted-foreground">Date</dt>
                  <dd className="mt-0.5 font-medium text-primary tabular-nums">
                    {formatAppointmentDate(selected.appointmentDate)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Time</dt>
                  <dd className="mt-0.5 font-medium text-primary tabular-nums">
                    {selected.timeSlot}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Duration</dt>
                  <dd className="mt-0.5 font-medium text-primary tabular-nums">
                    {selected.service
                      ? formatDuration(selected.service.duration)
                      : "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Total</dt>
                  <dd className="mt-0.5 font-semibold text-primary tabular-nums">
                    {formatUsd(selected.servicePrice)}
                  </dd>
                </div>
              </dl>
              {selected.message ? (
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Your note</p>
                  <p className="leading-relaxed text-foreground">
                    {selected.message}
                  </p>
                </div>
              ) : null}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* Cancel Confirm */}
      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onOpenChange={(open) => {
          if (!open) setCancelTarget(null)
        }}
        title="Cancel this appointment?"
        description="This releases your requested time slot. You can always book another slot later."
        confirmLabel="Cancel appointment"
        cancelLabel="Keep request"
        destructive
        loading={cancelling}
        onConfirm={handleCancel}
      />
    </div>
  )
}
