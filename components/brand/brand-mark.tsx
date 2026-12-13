import * as React from "react"
import { cn } from "@/lib/utils"

export function BrandMark({
  className,
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      role="img"
      aria-label="Velour & Comb emblem"
      className={cn("size-8 shrink-0", className)}
      {...props}
    >
      <rect width="64" height="64" rx="14" className="fill-velour-900" />
      <polygon
        points="35.35,25.8 28.65,30.2 17,5"
        className="fill-velour-50 stroke-velour-50"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line
        x1="32"
        y1="28"
        x2="42"
        y2="43.7"
        className="stroke-velour-50"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle
        cx="46"
        cy="50"
        r="6"
        fill="none"
        className="stroke-velour-50"
        strokeWidth="4.5"
      />
      <polygon
        points="28.65,25.8 35.35,30.2 47,5"
        className="fill-velour-50 stroke-velour-50"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line
        x1="32"
        y1="28"
        x2="22"
        y2="43.7"
        className="stroke-velour-50"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle
        cx="18"
        cy="50"
        r="6"
        fill="none"
        className="stroke-velour-50"
        strokeWidth="4.5"
      />
      <circle cx="32" cy="28" r="3.4" className="fill-terracotta-400" />
    </svg>
  )
}
