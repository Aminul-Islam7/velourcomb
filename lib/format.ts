const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
})

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

export function formatUsd(amount: number): string {
  return usdFormatter.format(amount)
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  if (remainder === 0) return `${hours} hr`
  return `${hours} hr ${remainder} min`
}

export function formatAppointmentDate(dateString: string): string {
  const parts = dateString.split("-").map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateString
  const date = new Date(parts[0], parts[1] - 1, parts[2])
  return fullDateFormatter.format(date)
}

export function formatTimestamp(value: string | null | undefined): string {
  if (!value) return "—"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"
  return shortDateFormatter.format(date)
}

export function getTodayDateString(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export function isSafeInternalPath(path: string | null | undefined): path is string {
  if (!path) return false
  return path.startsWith("/") && !path.startsWith("//") && !path.includes("\\")
}

export function getFirstName(fullName: string): string {
  const first = fullName.trim().split(/\s+/)[0]
  return first || "Account"
}

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "VC"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function getSlotGroup(slot: string): "Morning" | "Afternoon" | "Evening" {
  const match = /^(\d+):(\d+)\s(AM|PM)$/.exec(slot)
  if (!match) return "Afternoon"
  let hour = Number(match[1])
  const meridiem = match[3]
  if (meridiem === "AM" && hour === 12) hour = 0
  if (meridiem === "PM" && hour !== 12) hour += 12
  if (hour < 12) return "Morning"
  if (hour < 17) return "Afternoon"
  return "Evening"
}
