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
      <div className="flex items-center justify-center px-6 py-16 sm:px-10">
        <RegisterForm />
      </div>

      <div className="hidden flex-col justify-between bg-surface-subtle p-12 lg:flex xl:p-16">
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Six curated treatment pillars from precision cuts to restorative body
          rituals.
        </p>
        <div className="space-y-5">
          <h2 className="font-display text-6xl leading-[0.95] font-semibold tracking-[-0.03em] text-primary xl:text-7xl">
            Your salon calendar, thoughtfully quiet.
          </h2>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Create your account in a moment. You can add an optional profile
            photo on the next step.
          </p>
        </div>
      </div>
    </div>
  )
}
