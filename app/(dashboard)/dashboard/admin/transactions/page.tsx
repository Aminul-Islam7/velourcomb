import type { Metadata } from "next"

import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import { StatusBadge } from "@/components/shared/status-badge"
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
import { getServerJwtToken, requireAdminSession } from "@/lib/session"
import type { Transaction } from "@/lib/types/api"

export const metadata: Metadata = {
  title: "Transactions",
}

export default async function AdminTransactionsPage() {
  await requireAdminSession()
  const token = await getServerJwtToken()
  let transactions: Transaction[] = []
  let error: string | null = null

  try {
    transactions = await apiRequest<Transaction[]>("/api/transactions", {
      token,
      cache: "no-store",
    })
  } catch (err) {
    console.error("Failed to fetch admin transactions:", err)
    error = "Could not load transaction history right now."
  }

  const paidTransactions = transactions.filter((tx) => tx.status === "paid")
  const totalRevenue = paidTransactions.reduce((sum, tx) => sum + tx.amount, 0)

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-primary sm:text-5xl">
          Transactions
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Read-only ledger verified exclusively through Stripe webhooks.
        </p>
      </div>

      {error ? (
        <ErrorPanel description={error} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-card p-6 shadow-ambient">
              <p className="text-xs font-medium text-muted-foreground">
                Verified revenue (USD)
              </p>
              <p className="mt-2 font-display text-5xl leading-none font-semibold text-primary tabular-nums">
                {formatUsd(totalRevenue)}
              </p>
            </div>
            <div className="rounded-xl bg-card p-6 shadow-ambient">
              <p className="text-xs font-medium text-muted-foreground">
                Successful payments
              </p>
              <p className="mt-2 font-display text-5xl leading-none font-semibold text-primary tabular-nums">
                {paidTransactions.length}
              </p>
            </div>
          </div>

          {transactions.length === 0 ? (
            <EmptyState
              title="No transactions yet"
              description="Completed Stripe Checkout payments will appear here automatically."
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
                        <p className="truncate text-xs text-muted-foreground">
                          {tx.customer?.name || "Customer"}
                          {tx.customer?.email ? ` · ${tx.customer.email}` : ""}
                        </p>
                      </div>
                      <span className="shrink-0 font-semibold text-primary tabular-nums">
                        {formatUsd(tx.amount)}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
                      <span>{formatTimestamp(tx.createdAt)}</span>
                      <StatusBadge status={tx.status} />
                    </div>
                    <p className="truncate font-mono text-[11px] text-muted-foreground">
                      {tx.stripeSessionId}
                    </p>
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
                      <TableHead>Appointment</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Session ID</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((tx) => (
                      <TableRow key={tx._id}>
                        <TableCell>
                          <div className="min-w-0">
                            <p className="truncate font-medium text-primary">
                              {tx.customer?.name || "Customer"}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {tx.customer?.email || ""}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[180px] truncate text-primary">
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
                        <TableCell className="max-w-[140px] truncate font-mono text-xs text-muted-foreground">
                          {tx.stripeSessionId}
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
        </>
      )}
    </div>
  )
}
