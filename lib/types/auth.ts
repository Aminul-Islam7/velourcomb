export type UserRole = "customer" | "admin"

export interface HeaderUser {
  id: string
  name: string
  email: string
  image?: string | null
  role: UserRole
}
