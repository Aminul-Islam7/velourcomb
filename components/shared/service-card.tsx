import Link from "next/link"
import { ClockIcon } from "lucide-react"

import { formatDuration, formatUsd } from "@/lib/format"
import type { Service } from "@/lib/types/api"
import { cn } from "@/lib/utils"

interface ServiceCardProps {
  service: Service
  featured?: boolean
  className?: string
}

export function ServiceCard({
  service,
  featured = false,
  className,
}: ServiceCardProps) {
  const href = `/services/${service.slug || service._id}`

  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl bg-card shadow-ambient transition-shadow duration-200 hover:shadow-ambient-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
        featured && "md:grid md:grid-cols-[1.25fr_1fr]",
        className
      )}
    >
      <div
        className={cn(
          "relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle",
          featured && "md:h-full md:aspect-auto md:min-h-[360px]"
        )}
      >
        <img
          src={service.image}
          alt={service.title}
          loading={featured ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col justify-between gap-5 p-6",
          featured && "md:p-9 lg:p-11"
        )}
      >
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-brand-accent-text">
            {service.category}
          </p>
          <h3
            className={cn(
              "font-display leading-[1.08] font-semibold text-primary",
              featured ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl sm:text-[28px]"
            )}
          >
            {service.title}
          </h3>
          {service.summary?.trim() || service.description ? (
            <p
              className={cn(
                "line-clamp-3 text-sm leading-relaxed text-muted-foreground",
                featured && "text-base"
              )}
            >
              {service.summary?.trim() || service.description}
            </p>
          ) : null}
        </div>

        <div className="flex items-end justify-between gap-4 pt-2">
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground tabular-nums">
            <ClockIcon className="size-4" aria-hidden="true" />
            <span>{formatDuration(service.duration)}</span>
          </span>
          <span
            className={cn(
              "font-sans font-semibold text-primary tabular-nums",
              featured ? "text-2xl sm:text-3xl" : "text-lg"
            )}
          >
            {formatUsd(service.price)}
          </span>
        </div>
      </div>
    </Link>
  )
}
