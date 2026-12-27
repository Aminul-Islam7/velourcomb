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
      <div className="relative hidden flex-col justify-end overflow-hidden bg-surface-subtle p-12 lg:flex xl:p-16">
        <img
          src="/images/login-day.jpg"
          alt="Stylist blow-drying a guest's hair inside Velour & Comb in daylight"
          className="absolute inset-0 block h-full w-full object-cover dark:hidden"
        />
        <img
          src="/images/login-night.jpg"
          alt="Stylist blow-drying a guest's hair inside Velour & Comb in warm evening light"
          className="absolute inset-0 hidden h-full w-full object-cover dark:block"
        />
        <div
          className="auth-photo-veil pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <h2 className="relative z-10 font-display text-6xl leading-[0.95] font-semibold tracking-[-0.03em] text-primary xl:text-7xl 2xl:text-[5rem]">
          Unhurried craft,
          <br />
          booked on your time.
        </h2>
      </div>

      <div className="flex items-center justify-center px-6 py-16 sm:px-10">
        <React.Suspense fallback={null}>
          <LoginForm />
        </React.Suspense>
      </div>
    </div>
  )
}
