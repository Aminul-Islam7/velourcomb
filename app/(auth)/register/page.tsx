import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { RegisterForm } from "@/components/auth/register-form"
import { getServerSession } from "@/lib/session"

export const metadata: Metadata = {
  title: "Get started",
}

export const dynamic = "force-dynamic"

export default async function RegisterPage() {
  const session = await getServerSession()
  if (session?.user) {
    redirect(session.user.role === "admin" ? "/dashboard/admin" : "/dashboard")
  }

  return (
    <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      <div className="relative hidden flex-col justify-end overflow-hidden bg-surface-subtle p-12 lg:flex xl:p-16">
        <img
          src="/images/register-day.jpg"
          alt="Velour & Comb spa and salon interior in daylight"
          className="absolute inset-0 block h-full w-full object-cover dark:hidden"
        />
        <img
          src="/images/register-night.jpg"
          alt="Velour & Comb spa and salon interior in warm evening light"
          className="absolute inset-0 hidden h-full w-full object-cover dark:block"
        />
        <div
          className="auth-photo-veil pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <h2 className="relative z-10 font-display text-6xl leading-[0.95] font-semibold tracking-[-0.03em] text-primary xl:text-7xl 2xl:text-[5rem]">
          Your salon calendar,
          <br />
          thoughtfully quiet.
        </h2>
      </div>

      <div className="flex items-center justify-center px-6 py-16 sm:px-10">
        <RegisterForm />
      </div>
    </div>
  )
}
