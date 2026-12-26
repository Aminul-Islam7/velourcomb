import { cn } from "@/lib/utils"

type BadgeTone =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "unpaid"
  | "paid"
  | "failed"
  | "active"
  | "inactive"
  | "blocked"

const TONE_CLASSES: Record<BadgeTone, string> = {
  pending: "bg-status-pending-bg text-status-pending-fg",
  confirmed: "bg-status-confirmed-bg text-status-confirmed-fg",
  paid: "bg-status-confirmed-bg text-status-confirmed-fg",
  active: "bg-status-confirmed-bg text-status-confirmed-fg",
  cancelled: "bg-status-cancelled-bg text-status-cancelled-fg",
  failed: "bg-status-cancelled-bg text-status-cancelled-fg",
  blocked: "bg-status-cancelled-bg text-status-cancelled-fg",
  unpaid: "bg-status-unpaid-bg text-status-unpaid-fg",
  inactive: "bg-status-unpaid-bg text-status-unpaid-fg",
}

const LABELS: Record<BadgeTone, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  unpaid: "Unpaid",
  paid: "Paid",
  failed: "Failed",
  active: "Active",
  inactive: "Inactive",
  blocked: "Blocked",
}

export function StatusBadge({
  status,
  className,
}: {
  status: BadgeTone
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        TONE_CLASSES[status],
        className
      )}
    >
      {LABELS[status]}
    </span>
  )
}
