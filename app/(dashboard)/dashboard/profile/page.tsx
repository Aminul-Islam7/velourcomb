import type { Metadata } from "next"
import { PasswordForm } from "@/components/dashboard/password-form"
import { ProfileForm } from "@/components/dashboard/profile-form"
import { requireSession } from "@/lib/session"

export const metadata: Metadata = {
  title: "Account Settings",
}

export default async function ProfilePage() {
  const session = await requireSession("/dashboard/profile")

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-primary sm:text-5xl">
          Account Settings
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Manage your profile details, photo, and password.
        </p>
      </div>
      <ProfileForm
        user={{
          name: session.user.name,
          email: session.user.email,
          phone: session.user.phone,
          image: session.user.image,
          role: session.user.role || "customer",
        }}
      />
      <PasswordForm />
    </div>
  )
}
