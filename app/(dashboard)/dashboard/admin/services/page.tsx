import type { Metadata } from "next"

import { AdminServicesView } from "@/components/admin/admin-services-view"
import { requireAdminSession } from "@/lib/session"

export const metadata: Metadata = {
  title: "Manage Services",
}

export default async function AdminServicesPage() {
  await requireAdminSession()
  return <AdminServicesView />
}
