import type { Metadata } from "next"

import { ProfileForm } from "@/components/dashboard/profile-form"
import { requireSession } from "@/lib/session"

export const metadata: Metadata = {
  title: "My Profile",
}

export default async function ProfilePage() {
  const session = await requireSession("/dashboard/profile")

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-primary sm:text-5xl">
          My profile
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Update your display name, contact number, and profile photo.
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
    </div>
  )
}
