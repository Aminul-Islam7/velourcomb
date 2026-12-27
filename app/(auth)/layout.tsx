import { SiteHeader } from "@/components/layout/site-header"
import { getServerSession } from "@/lib/session"

export const dynamic = "force-dynamic"

export default async function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await getServerSession()
  const initialUser = session?.user
    ? {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image ?? null,
        role:
          session.user.role === "admin"
            ? ("admin" as const)
            : ("customer" as const),
      }
    : null

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SiteHeader initialUser={initialUser} />
      <main className="flex-1">{children}</main>
    </div>
  )
}
