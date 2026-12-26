import * as React from "react"
import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { LoginForm } from "@/components/auth/login-form"
import { getServerSession } from "@/lib/session"

export const metadata: Metadata = {
  title: "Log in",
}

export const dynamic = "force-dynamic"

export default async function LoginPage() {
  const session = await getServerSession()
  if (session?.user) {
    redirect(session.user.role === "admin" ? "/dashboard/admin" : "/dashboard")
  }

  return (
    <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-surface-subtle p-12 lg:flex xl:p-16">
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          SoHo flagship studio open Tuesday through Sunday, 10:00 AM to 8:00 PM.
        </p>
        <div className="space-y-5">
          <h2 className="font-display text-6xl leading-[0.95] font-semibold tracking-[-0.03em] text-primary xl:text-7xl">
            Unhurried craft, booked on your time.
          </h2>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Request your treatment slot in seconds, receive studio confirmation,
            and check out securely with Stripe.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-16 sm:px-10">
        <React.Suspense fallback={null}>
          <LoginForm />
        </React.Suspense>
      </div>
    </div>
  )
}
