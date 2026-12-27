import { ApiError, apiRequest } from "@/lib/api"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { CheckIcon, ClockIcon, HomeIcon } from "lucide-react"
import { formatDuration, formatUsd } from "@/lib/format"
import { getServerJwtToken, getServerSession } from "@/lib/session"

import { BookingForm } from "@/components/services/booking-form"
import { Button } from "@/components/ui/button"
import { ErrorPanel } from "@/components/shared/error-panel"
import Link from "next/link"
import type { Metadata } from "next"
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
  const session = await getServerSession()

  let service: Service | null = null
  let errorMessage: string | null = null

  try {
    const token = session?.user ? await getServerJwtToken() : null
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

  const userRole = session?.user?.role === "admin" ? "admin" : "customer"
  const isBlocked = Boolean(session?.user?.isBlocked)

  return (
    <section className="container py-10 md:py-14 lg:py-16">
      <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink
              render={<Link href="/" aria-label="Home" />}
              className="inline-flex items-center"
            >
              <HomeIcon className="size-4" aria-hidden="true" />
              <span className="sr-only">Home</span>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/services" />}>
              Treatments
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink
              render={
                <Link
                  href={`/services?category=${encodeURIComponent(service.category)}`}
                />
              }
            >
              {service.category}
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
        {/* Treatment Visual & Specs */}
        <div className="space-y-8">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-subtle shadow-ambient">
            <img
              src={service.image}
              alt={service.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-primary sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>
              {service.summary ? (
                <p className="max-w-2xl text-lg leading-relaxed text-foreground/90 sm:text-xl">
                  {service.summary}
                </p>
              ) : null}
            </div>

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
                  <ClockIcon
                    className="size-5 text-brand-accent-text"
                    aria-hidden="true"
                  />
                  <span>{formatDuration(service.duration)}</span>
                </p>
              </div>
            </div>

            {/* Full Description */}
            <div className="space-y-2.5">
              <h2 className="font-display text-3xl font-semibold text-primary">
                About this treatment
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {service.description}
              </p>
            </div>

            {/* Highlights */}
            {service.highlights && service.highlights.length > 0 ? (
              <div className="space-y-4">
                <h2 className="font-display text-3xl font-semibold text-primary">
                  Highlights
                </h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl bg-surface-subtle/70 p-4 text-sm leading-relaxed text-foreground sm:text-base"
                    >
                      <CheckIcon
                        className="mt-0.5 size-4 shrink-0 text-brand-accent-text"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Treatment Steps */}
            {service.steps && service.steps.length > 0 ? (
              <div className="space-y-4">
                <h2 className="font-display text-3xl font-semibold text-primary">
                  What to expect
                </h2>
                <ol className="divide-y divide-border">
                  {service.steps.map((step, index) => (
                    <li
                      key={`${index}-${step.title}`}
                      className="flex items-start gap-5 py-4"
                    >
                      <span className="font-display text-3xl leading-none font-medium text-brand-accent-text tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-base font-semibold text-primary">
                          {step.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            {/* Preparation Notes */}
            {service.prepNotes ? (
              <div className="space-y-2 rounded-xl bg-surface-subtle p-6">
                <h2 className="font-display text-2xl font-semibold text-primary">
                  Before your visit
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {service.prepNotes}
                </p>
              </div>
            ) : null}

            {/* Tags */}
            {service.tags && service.tags.length > 0 ? (
              <div className="flex flex-wrap gap-2 pt-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-surface-subtle px-3.5 py-1.5 text-xs font-medium text-muted-foreground capitalize"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Sticky Booking Panel */}
        <div className="lg:sticky lg:top-24">
          {!session?.user ? (
            <div className="space-y-6 rounded-2xl bg-surface-subtle p-7 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-5">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-primary sm:text-4xl">
                    Reserve a slot
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Open 10:00 AM to 9:00 PM ({formatDuration(service.duration)}{" "}
                    session)
                  </p>
                </div>
                <span className="text-2xl font-semibold text-primary tabular-nums">
                  {formatUsd(service.price)}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Sign in or create a free account to pick your date, view live
                slot availability, and request this appointment.
              </p>
              <div className="flex flex-col gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  shape="pill"
                  className="h-13 w-full text-base"
                  render={
                    <Link
                      href={`/login?callbackUrl=${encodeURIComponent(`/services/${id}`)}`}
                    />
                  }
                  nativeButton={false}
                >
                  Log in to book
                </Button>
                <Button
                  size="lg"
                  shape="pill"
                  className="h-12 w-full"
                  render={<Link href="/register" />}
                  nativeButton={false}
                >
                  Create an account
                </Button>
              </div>
            </div>
          ) : isBlocked ? (
            <ErrorPanel
              title="Account restricted"
              description="Your account cannot submit new appointment requests right now. Please contact the studio concierge for help."
            />
          ) : (
            <BookingForm service={service} userRole={userRole} />
          )}
        </div>
      </div>
    </section>
  )
}
