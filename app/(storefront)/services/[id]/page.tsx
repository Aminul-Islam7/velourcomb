import Link from "next/link"
import type { Metadata } from "next"
import { ClockIcon } from "lucide-react"

import { BookingForm } from "@/components/services/booking-form"
import { ErrorPanel } from "@/components/shared/error-panel"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { ApiError, apiRequest } from "@/lib/api"
import { formatDuration, formatUsd } from "@/lib/format"
import { getServerJwtToken, requireSession } from "@/lib/session"
import type { Service } from "@/lib/types/api"

export const metadata: Metadata = {
  title: "Treatment Details",
}

export const dynamic = "force-dynamic"

export default async function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const session = await requireSession(`/services/${id}`)

  if (session.user.isBlocked) {
    return (
      <section className="container py-20">
        <ErrorPanel
          title="Account restricted"
          description="Your account cannot submit new appointment requests right now. Please contact the studio concierge for help."
          action={
            <Button
              shape="pill"
              size="lg"
              render={<Link href="/services" />}
              nativeButton={false}
            >
              Browse services
            </Button>
          }
        />
      </section>
    )
  }

  let service: Service | null = null
  let errorMessage: string | null = null

  try {
    const token = await getServerJwtToken()
    service = await apiRequest<Service>(
      `/api/services/${encodeURIComponent(id)}`,
      { token, cache: "no-store" }
    )
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      errorMessage =
        "This treatment is unavailable or could not be found in our studio menu."
    } else {
      console.error("Failed to fetch service detail:", err)
      errorMessage = "We could not load this treatment right now."
    }
  }

  if (!service || errorMessage) {
    return (
      <section className="container py-20">
        <ErrorPanel
          title="Treatment unavailable"
          description={
            errorMessage ||
            "This treatment is currently inactive or does not exist."
          }
          action={
            <Button
              shape="pill"
              size="lg"
              render={<Link href="/services" />}
              nativeButton={false}
            >
              Back to all services
            </Button>
          }
        />
      </section>
    )
  }

  const userRole = session.user.role === "admin" ? "admin" : "customer"

  return (
    <section className="container py-10 md:py-14 lg:py-16">
      <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/services" />}>
              Treatments
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{service.serviceName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
        {/* Treatment Visual & Specs */}
        <div className="space-y-8">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-subtle shadow-ambient">
            <img
              src={service.image}
              alt={service.serviceName}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-5">
            <p className="text-sm font-medium text-brand-accent-text">
              {service.category}
            </p>
            <h1 className="font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.96] font-semibold tracking-[-0.025em] text-primary">
              {service.serviceName}
            </h1>

            <div className="flex flex-wrap items-center gap-6 border-y border-border py-5">
              <div>
                <p className="text-xs text-muted-foreground">Price</p>
                <p className="mt-0.5 text-3xl font-semibold text-primary tabular-nums">
                  {formatUsd(service.price)}
                </p>
              </div>
              <div className="h-10 w-px bg-border" aria-hidden="true" />
              <div>
                <p className="text-xs text-muted-foreground">Duration</p>
                <p className="mt-0.5 inline-flex items-center gap-2 text-2xl font-medium text-primary tabular-nums">
                  <ClockIcon className="size-5 text-brand-accent-text" aria-hidden="true" />
                  <span>{formatDuration(service.duration)}</span>
                </p>
              </div>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.description}
            </p>
          </div>
        </div>

        {/* Sticky Booking Panel */}
        <div className="lg:sticky lg:top-24">
          <BookingForm service={service} userRole={userRole} />
        </div>
      </div>
    </section>
  )
}
