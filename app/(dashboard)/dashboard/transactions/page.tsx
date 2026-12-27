import Link from "next/link"
import type { Metadata } from "next"

import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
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
import { apiRequest } from "@/lib/api"
import {
  formatAppointmentDate,
  formatTimestamp,
  formatUsd,
} from "@/lib/format"
import { getServerJwtToken, requireSession } from "@/lib/session"
import type { Transaction } from "@/lib/types/api"

export const metadata: Metadata = {
  title: "Payment History",
}

export default async function CustomerTransactionsPage() {
  await requireSession("/dashboard/transactions")
  const token = await getServerJwtToken()
  let transactions: Transaction[] = []
  let error: string | null = null

  try {
    transactions = await apiRequest<Transaction[]>("/api/transactions", {
      token,
      cache: "no-store",
    })
  } catch (err) {
    console.error("Failed to fetch customer transactions:", err)
    error = "Could not load your payment history right now."
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-primary sm:text-5xl">
          Payment history
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Verified Stripe payments recorded for your salon appointments.
        </p>
      </div>

      {error ? (
        <ErrorPanel description={error} />
      ) : transactions.length === 0 ? (
        <EmptyState
          title="No payments recorded yet"
          description="Once a confirmed appointment is paid through Stripe Checkout, your receipt appears here automatically."
          action={
            <Button
              size="lg"
              shape="pill"
              render={<Link href="/dashboard/appointments" />}
              nativeButton={false}
            >
              View appointments
            </Button>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-card shadow-ambient">
          {/* Mobile Stacked List */}
          <div className="divide-y divide-border md:hidden">
            {transactions.map((tx) => (
              <div key={tx._id} className="space-y-2.5 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-primary">
                      {tx.service?.title || "Salon treatment"}
                    </p>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {tx.appointment
                        ? `${formatAppointmentDate(tx.appointment.appointmentDate)} at ${tx.appointment.timeSlot}`
                        : "—"}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold text-primary tabular-nums">
                    {formatUsd(tx.amount)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
                  <span>{formatTimestamp(tx.createdAt)}</span>
                  <StatusBadge status={tx.status} />
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Treatment</TableHead>
                  <TableHead>Appointment</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((tx) => (
                  <TableRow key={tx._id}>
                    <TableCell className="font-medium text-primary">
                      {tx.service?.title || "Salon treatment"}
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {tx.appointment
                        ? `${formatAppointmentDate(tx.appointment.appointmentDate)} at ${tx.appointment.timeSlot}`
                        : "—"}
                    </TableCell>
                    <TableCell className="font-semibold text-primary tabular-nums">
                      {formatUsd(tx.amount)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={tx.status} />
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {formatTimestamp(tx.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
  )
}
