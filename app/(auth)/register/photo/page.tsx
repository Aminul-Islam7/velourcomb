import type { Metadata } from "next"

import { RegisterPhotoStep } from "@/components/auth/register-photo-step"
import { requireSession } from "@/lib/session"

export const metadata: Metadata = {
  title: "Add profile photo",
}

export const dynamic = "force-dynamic"

export default async function RegisterPhotoPage() {
  const session = await requireSession("/register/photo")

  return (
    <div className="flex min-h-[calc(100svh-4rem)] items-center justify-center px-6 py-16 sm:px-10">
      <RegisterPhotoStep
        initialName={session.user.name}
        initialImage={session.user.image}
      />
    </div>
  )
}
