import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { ErrorPanel } from "@/components/shared/error-panel"
import { requireSession, toHeaderUser } from "@/lib/session"

export const dynamic = "force-dynamic"

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await requireSession("/dashboard")
  const headerUser = toHeaderUser(session)

  if (!headerUser) {
    return null
  }

  if (session.user.isBlocked) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-background p-6">
        <ErrorPanel
          title="Account restricted"
          description="Your account is currently blocked from accessing the dashboard. Please contact the studio concierge for assistance."
        />
      </div>
    )
  }

  return <DashboardShell user={headerUser}>{children}</DashboardShell>
}
