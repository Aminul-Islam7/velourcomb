import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth, type AuthSession } from "@/lib/auth"
import type { HeaderUser, UserRole } from "@/lib/types/auth"

export function toHeaderUser(session: AuthSession | null): HeaderUser | null {
  if (!session?.user) return null
  const role: UserRole =
    session.user.role === "admin" ? "admin" : "customer"
  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    image: session.user.image ?? null,
    role,
  }
}

export async function getServerSession(): Promise<AuthSession | null> {
  const requestHeaders = await headers()
  try {
    return await auth.api.getSession({
      headers: requestHeaders,
    })
  } catch (error) {
    console.error("Failed to read server session:", error)
    return null
  }
}

export async function requireSession(
  callbackUrl: string
): Promise<AuthSession> {
  const session = await getServerSession()
  if (!session?.user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`)
  }
  return session
}

export async function requireAdminSession(): Promise<AuthSession> {
  const session = await requireSession("/dashboard/admin")
  if (session.user.role !== "admin") {
    redirect("/dashboard")
  }
  return session
}

export async function getServerJwtToken(): Promise<string | null> {
  try {
    const result = await auth.api.getToken({
      headers: await headers(),
    })
    return result?.token ?? null
  } catch (error) {
    console.error("Failed to retrieve server JWT:", error)
    return null
  }
}
