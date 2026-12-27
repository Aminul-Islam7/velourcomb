"use client"

import * as React from "react"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import { TableRowsSkeleton } from "@/components/shared/page-skeletons"
import { StatusBadge } from "@/components/shared/status-badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
import { getClientJwtToken } from "@/lib/auth-client"
import { formatTimestamp, getInitials } from "@/lib/format"
import type { ApiUser } from "@/lib/types/api"

export function AdminUsersView() {
  const [customers, setCustomers] = React.useState<ApiUser[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [target, setTarget] = React.useState<ApiUser | null>(null)
  const [updating, setUpdating] = React.useState(false)

  const loadCustomers = React.useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const token = await getClientJwtToken()
      if (!token) {
        setError("Session expired. Please log in again.")
        return
      }
      const data = await apiRequest<ApiUser[]>("/api/users", { token })
      setCustomers(data)
    } catch (err) {
      console.error("Failed to fetch customers:", err)
      setError("Could not load registered customers right now.")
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
        return apiRequest<ApiUser[]>("/api/users", { token })
      })
      .then((data) => {
        if (active) setCustomers(data)
      })
      .catch((err) => {
        console.error("Failed to fetch customers:", err)
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load registered customers right now."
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

  async function handleToggleBlock() {
    if (!target) return
    setUpdating(true)
    try {
      const token = await getClientJwtToken()
      if (!token) return
      const updated = await apiRequest<ApiUser>(
        `/api/users/${target._id}/block`,
        {
          method: "PATCH",
          token,
        }
      )
      setCustomers((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      )
      setTarget(null)
      toast.success(
        updated.isBlocked ? "Customer blocked" : "Customer unblocked"
      )
    } catch (err) {
      console.error("Toggle block failed:", err)
      toast.error(
        err instanceof Error ? err.message : "Could not update account status."
      )
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="space-y-6">
      {loading ? (
        <TableRowsSkeleton rows={5} />
      ) : error ? (
        <ErrorPanel
          description={error}
          action={
            <Button
              variant="outline"
              shape="pill"
              onClick={() => void loadCustomers()}
            >
              Retry
            </Button>
          }
        />
      ) : customers.length === 0 ? (
        <EmptyState
          title="No customers registered yet"
          description="Customer accounts appear here as soon as guests sign up."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-card shadow-ambient">
          {/* Mobile Stacked List */}
          <div className="divide-y divide-border md:hidden">
            {customers.map((customer) => (
              <div key={customer._id} className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar size="sm" className="size-9 shrink-0">
                      {customer.image ? (
                        <AvatarImage
                          src={customer.image}
                          alt={customer.name}
                        />
                      ) : null}
                      <AvatarFallback className="bg-surface-subtle text-xs font-semibold text-primary">
                        {getInitials(customer.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-primary">
                        {customer.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {customer.email}
                      </p>
                    </div>
                  </div>
                  <StatusBadge
                    status={customer.isBlocked ? "blocked" : "active"}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 pt-1 text-xs text-muted-foreground tabular-nums">
                  <span>
                    {customer.phone || "No phone"} · Joined{" "}
                    {formatTimestamp(customer.createdAt)}
                  </span>
                  <Button
                    type="button"
                    size="xs"
                    shape="pill"
                    variant={customer.isBlocked ? "outline" : "destructive"}
                    onClick={() => setTarget(customer)}
                  >
                    {customer.isBlocked ? "Unblock" : "Block"}
                  </Button>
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
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer) => (
                  <TableRow key={customer._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar size="sm" className="size-8">
                          {customer.image ? (
                            <AvatarImage
                              src={customer.image}
                              alt={customer.name}
                            />
                          ) : null}
                          <AvatarFallback className="bg-surface-subtle text-xs font-semibold text-primary">
                            {getInitials(customer.name)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-primary">
                          {customer.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {customer.email}
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {customer.phone || "—"}
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {formatTimestamp(customer.createdAt)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge
                        status={customer.isBlocked ? "blocked" : "active"}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        size="xs"
                        shape="pill"
                        variant={customer.isBlocked ? "outline" : "destructive"}
                        onClick={() => setTarget(customer)}
                      >
                        {customer.isBlocked ? "Unblock" : "Block"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        onOpenChange={(open) => {
          if (!open) setTarget(null)
        }}
        title={
          target?.isBlocked ? "Unblock this customer?" : "Block this customer?"
        }
        description={
          target?.isBlocked
            ? `${target.name} will regain access to book appointments and sign in.`
            : `${target?.name || "This customer"} will be prevented from accessing protected routes and submitting new bookings.`
        }
        confirmLabel={target?.isBlocked ? "Unblock" : "Block customer"}
        destructive={!target?.isBlocked}
        loading={updating}
        onConfirm={handleToggleBlock}
      />
    </div>
  )
}
