import type { Metadata } from "next"

import { AdminUsersView } from "@/components/admin/admin-users-view"
import { requireAdminSession } from "@/lib/session"

export const metadata: Metadata = {
  title: "Manage Users",
}

export default async function AdminUsersPage() {
  await requireAdminSession()
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-primary sm:text-5xl">
          Manage users
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Review registered customers and block or restore booking access when
          needed.
        </p>
      </div>
      <AdminUsersView />
    </div>
  )
}
