import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { getServerSession, toHeaderUser } from "@/lib/session"

export const dynamic = "force-dynamic"

export default async function StorefrontLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await getServerSession()
  const initialUser = toHeaderUser(session)

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader initialUser={initialUser} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}
