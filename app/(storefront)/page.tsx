import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"
import { SERVICE_CATEGORIES, SITE_INFO } from "@/lib/constants"

import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import { HeroVideo } from "@/components/home/hero-video"
import Link from "next/link"
import type { Service } from "@/lib/types/api"
import { ServiceCard } from "@/components/shared/service-card"
import { apiRequest } from "@/lib/api"
import { getServerSession } from "@/lib/session"

export const dynamic = "force-dynamic"

const BOOKING_STEPS = [
  {
    number: "01",
    title: "Pick your service & time",
    description:
      "Compare upfront USD prices and durations, then choose any open slot from 10:00 AM to 9:00 PM.",
  },
  {
    number: "02",
    title: "Get confirmed fast",
    description:
      "We confirm your spot directly. Plans change? Cancel pending requests anytime from your account.",
  },
  {
    number: "03",
    title: "Pay only once confirmed",
    description:
      "Check out securely with Stripe after your appointment is locked in. Your receipt saves automatically.",
  },
] as const

async function loadHomeServices(): Promise<{
  services: Service[]
  featured: Service[]
  error: string | null
}> {
  try {
    const [allServices, featuredServices] = await Promise.all([
      apiRequest<Service[]>("/api/services", { cache: "no-store" }),
      apiRequest<Service[]>("/api/services?featured=true", {
        cache: "no-store",
      }),
    ])
    const showcase =
      featuredServices.length >= 6
        ? featuredServices
        : allServices.slice(0, Math.max(6, featuredServices.length))
    return {
      services: allServices,
      featured: showcase,
      error: null,
    }
  } catch (err) {
    console.error("Failed to fetch home services:", err)
    return {
      services: [],
      featured: [],
      error:
        "We could not load treatments right now. Please refresh in a moment.",
    }
  }
}

export default async function HomePage() {
  const [{ services, featured, error }, session] = await Promise.all([
    loadHomeServices(),
    getServerSession(),
  ])
  const heroImageService = featured[0] ?? services[0] ?? null
  const dashboardHref = session?.user
    ? session.user.role === "admin"
      ? "/dashboard/admin"
      : "/dashboard"
    : null

  const categoryImageMap = new Map<string, string>()
  for (const service of services) {
    if (!categoryImageMap.has(service.category) && service.image) {
      categoryImageMap.set(service.category, service.image)
    }
  }

  return (
    <div className="overflow-x-clip">
      {/* Partial-Fade Background Video Hero */}
      <section className="relative isolate -mt-16 flex min-h-[540px] w-full items-center overflow-hidden bg-background pt-16 pb-8 sm:min-h-[620px] md:-mt-[72px] md:pt-[72px] lg:h-[82svh] lg:max-h-[780px] lg:pb-0">
        <HeroVideo
          src="/videos/salon-hero-loop-pingpong.mp4"
          poster={heroImageService?.image}
        />

        <div
          className="pointer-events-none absolute -inset-1 hero-video-veil"
          aria-hidden="true"
        />

        <div className="relative z-10 container">
          <div className="mx-auto flex max-w-xl flex-col items-center space-y-6 text-center lg:mx-0 lg:items-start lg:text-left">
            <h1 className="font-display text-[clamp(3.25rem,6.8vw,6rem)] leading-[0.94] font-semibold tracking-[-0.03em] text-primary">
              Quiet luxury, crafted for hair, skin, and body.
            </h1>

            <p className="max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
              Hair, skin, nails, makeup, grooming, and spa care with upfront
              prices and easy online booking from 10:00 AM to 9:00 PM.
            </p>

            <div className="flex w-full flex-col items-center gap-3 pt-1 sm:w-auto sm:flex-row">
              <Button
                variant="default"
                size="lg"
                shape="pill"
                className="h-13 w-full px-8 text-base sm:h-14 sm:w-auto sm:px-9"
                render={<Link href="/services" />}
                nativeButton={false}
              >
                Explore treatments
              </Button>
              <Button
                variant="outline"
                size="lg"
                shape="pill"
                className="h-13 w-full bg-background/70 px-8 text-base backdrop-blur-sm sm:h-14 sm:w-auto sm:px-9"
                render={<Link href={dashboardHref ?? "/register"} />}
                nativeButton={false}
              >
                {dashboardHref ? "Go to dashboard" : "Get started"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Treatments */}
      <section className="relative z-10 -mt-px bg-surface-subtle py-14 md:py-20">
        <div className="container">
          <div className="mb-8 flex items-end justify-between gap-4 md:mb-10">
            <h2 className="font-display text-3xl leading-[1.02] font-semibold tracking-[-0.02em] text-primary sm:text-4xl lg:text-5xl">
              Popular treatments
            </h2>
            <Button
              variant="outline"
              size="default"
              shape="pill"
              className="shrink-0 px-5 sm:px-6"
              render={<Link href="/services" />}
              nativeButton={false}
            >
              <span className="sm:hidden">See all</span>
              <span className="hidden sm:inline">See all treatments</span>
            </Button>
          </div>

          {error ? (
            <ErrorPanel description={error} />
          ) : featured.length === 0 ? (
            <EmptyState
              title="Treatments are being updated"
              description="New appointments will appear here shortly. Check back soon or explore the full menu."
            />
          ) : (
            <div className="space-y-6">
              <ServiceCard service={featured[0]} featured />

              {featured.length > 1 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {featured.slice(1).map((service) => (
                    <ServiceCard key={service._id} service={service} />
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </section>

      {/* Service Categories (3x2 Desktop, 2x3 Mobile/Tablet) */}
      <section className="container py-14 md:py-20">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end md:mb-10">
          <h2 className="font-display text-3xl leading-[1.02] font-semibold tracking-[-0.02em] text-primary sm:text-4xl lg:text-5xl">
            Browse by category
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Hair, skin, nails, makeup, grooming, and spa care.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {SERVICE_CATEGORIES.map((category) => {
            const categoryImage = categoryImageMap.get(category.slug)
            return (
              <Link
                key={category.slug}
                href={`/services?category=${encodeURIComponent(category.slug)}`}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xl bg-surface-subtle p-5 transition-shadow duration-200 hover:shadow-ambient-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:aspect-[4/3] sm:p-7"
              >
                {categoryImage ? (
                  <>
                    <img
                      src={categoryImage}
                      alt={category.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-velour-950/85 via-velour-950/35 to-transparent"
                      aria-hidden="true"
                    />
                  </>
                ) : null}

                <div className="relative z-10 space-y-1.5">
                  <h3
                    className={
                      categoryImage
                        ? "font-display text-2xl leading-tight font-semibold text-velour-50 sm:text-3xl lg:text-4xl"
                        : "font-display text-2xl leading-tight font-semibold text-primary sm:text-3xl lg:text-4xl"
                    }
                  >
                    {category.name}
                  </h3>
                  <p
                    className={
                      categoryImage
                        ? "line-clamp-2 text-xs leading-relaxed text-velour-100/90 sm:text-sm"
                        : "line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm"
                    }
                  >
                    {category.subtitle}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* How Booking Works */}
      <section className="bg-surface-subtle py-12 md:py-16">
        <div className="container">
          <h2 className="mb-8 font-display text-3xl leading-[1.02] font-semibold tracking-[-0.02em] text-primary sm:text-4xl">
            Book in three easy steps
          </h2>

          <div className="grid gap-8 md:grid-cols-3 md:gap-8">
            {BOOKING_STEPS.map((step) => (
              <div
                key={step.number}
                className="space-y-3 border-t border-border pt-5"
              >
                <span className="font-display text-5xl leading-none font-medium text-brand-accent-text tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display text-2xl leading-tight font-semibold text-primary sm:text-[26px]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise & Location */}
      <section className="container py-14 md:py-20">
        <div className="grid items-center gap-8 rounded-2xl bg-surface-subtle p-6 sm:p-10 lg:grid-cols-2 lg:gap-12">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-card">
            <img
              src="/images/salon-lounge-day.jpg"
              alt="Inside Velour & Comb salon in natural daylight"
              loading="lazy"
              className="block h-full w-full object-cover dark:hidden"
            />
            <img
              src="/images/salon-lounge-night.jpg"
              alt="Inside Velour & Comb salon in warm evening light"
              loading="lazy"
              className="hidden h-full w-full object-cover dark:block"
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-2.5">
              <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.02em] text-primary sm:text-4xl lg:text-5xl">
                No waiting rooms. No surprise charges.
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                Every visit starts on time, feels unhurried, and shows the exact
                price before you reserve.
              </p>
            </div>

            <div className="space-y-4 border-t border-border pt-5 text-sm sm:text-base">
              <div className="flex items-start gap-3">
                <MapPinIcon
                  className="mt-1 size-4 shrink-0 text-brand-accent-text"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-primary">
                    {SITE_INFO.address.street}
                  </p>
                  <p className="text-muted-foreground">
                    {SITE_INFO.address.neighborhood}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ClockIcon
                  className="mt-1 size-4 shrink-0 text-brand-accent-text"
                  aria-hidden="true"
                />
                <dl className="w-full max-w-xs space-y-1 text-sm">
                  {SITE_INFO.hours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex items-center justify-between gap-4"
                    >
                      <dt className="text-muted-foreground">{entry.days}</dt>
                      <dd className="font-medium text-primary tabular-nums">
                        {entry.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm">
                <a
                  href={SITE_INFO.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-medium text-primary tabular-nums hover:text-brand-accent-text"
                >
                  <PhoneIcon className="size-4" aria-hidden="true" />
                  <span>{SITE_INFO.contact.phone}</span>
                </a>
                <a
                  href={SITE_INFO.contact.emailHref}
                  className="inline-flex items-center gap-2 font-medium text-primary hover:text-brand-accent-text"
                >
                  <MailIcon className="size-4" aria-hidden="true" />
                  <span>{SITE_INFO.contact.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Conversion CTA */}
      <section className="container pb-16 md:pb-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-primary px-7 py-12 text-primary-foreground sm:px-12 sm:py-16 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-3">
            <h2 className="font-display text-3xl leading-[1.02] font-semibold tracking-[-0.02em] sm:text-4xl">
              Ready to look and feel your best?
            </h2>
            <p className="text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
              Book your next hair, skin, nail, or spa visit online in under a
              minute.
            </p>
          </div>
          <Button
            variant="secondary"
            size="lg"
            shape="pill"
            className="h-13 shrink-0 px-9 text-base sm:h-14 sm:px-10"
            render={<Link href="/services" />}
            nativeButton={false}
          >
            Book an appointment
          </Button>
        </div>
      </section>
    </div>
  )
}
