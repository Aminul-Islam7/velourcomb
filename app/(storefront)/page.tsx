import Link from "next/link"
import { ArrowUpRightIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"

import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import { ServiceCard } from "@/components/shared/service-card"
import { Button } from "@/components/ui/button"
import { apiRequest } from "@/lib/api"
import { SERVICE_CATEGORIES, SITE_INFO } from "@/lib/constants"
import type { Service } from "@/lib/types/api"

export const dynamic = "force-dynamic"

const BOOKING_STEPS = [
  {
    number: "01",
    title: "Select a treatment and time",
    description:
      "Browse six studio pillars with transparent USD pricing and durations, then request any open half-hour slot from 10:00 AM to 8:00 PM.",
  },
  {
    number: "02",
    title: "Receive studio confirmation",
    description:
      "Our concierge reviews your request and confirms your chair or suite. Pending appointments can be cancelled anytime before confirmation.",
  },
  {
    number: "03",
    title: "Check out securely with Stripe",
    description:
      "Once confirmed, complete payment directly from your dashboard with verified Stripe Checkout. Your receipt posts automatically.",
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
        "We could not load treatments from the studio catalog right now. Please refresh in a moment.",
    }
  }
}

export default async function HomePage() {
  const { services, featured, error } = await loadHomeServices()
  const heroImageService = featured[0] ?? services[0] ?? null
  const studioImageService = services[1] ?? featured[1] ?? heroImageService

  const pillarImageMap = new Map<string, string>()
  for (const service of services) {
    if (!pillarImageMap.has(service.category) && service.image) {
      pillarImageMap.set(service.category, service.image)
    }
  }

  return (
    <div className="overflow-x-clip">
      {/* Monumental Editorial Hero */}
      <section className="container pt-10 pb-16 md:pt-14 md:pb-24 lg:pt-16 lg:pb-28">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="space-y-8 pb-2">
            <h1 className="font-display text-[clamp(3.6rem,9.2vw,8.25rem)] leading-[0.9] font-semibold tracking-[-0.03em] text-primary">
              Quiet luxury, crafted for your hair, skin, and body.
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              An editorial salon and wellness studio in SoHo. Explore clear
              durations and USD pricing, then reserve open half-hour slots
              online.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                size="lg"
                shape="pill"
                className="h-15 px-9 text-base sm:h-16 sm:px-11 sm:text-lg"
                render={<Link href="/services" />}
                nativeButton={false}
              >
                Explore treatments
              </Button>
              <Button
                variant="outline"
                size="lg"
                shape="pill"
                className="h-15 px-9 text-base sm:h-16 sm:px-10 sm:text-lg"
                render={<Link href="/register" />}
                nativeButton={false}
              >
                Create account
              </Button>
            </div>
          </div>

          {heroImageService ? (
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface-subtle shadow-ambient-hover lg:aspect-[3/4]">
              <img
                src={heroImageService.image}
                alt={heroImageService.serviceName}
                className="h-full w-full object-cover"
              />
              <Link
                href={`/services/${heroImageService.slug || heroImageService._id}`}
                className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-xl bg-background/92 px-5 py-4 backdrop-blur-md transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-ring"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-brand-accent-text">
                    Featured treatment
                  </p>
                  <p className="truncate font-display text-2xl font-semibold text-primary">
                    {heroImageService.serviceName}
                  </p>
                </div>
                <ArrowUpRightIcon
                  className="size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
              </Link>
            </div>
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col justify-end rounded-2xl bg-surface-subtle p-8 lg:aspect-[3/4]">
              <p className="font-display text-4xl leading-tight font-semibold text-primary">
                Six signature pillars. Open Tuesday through Sunday.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Editorial Manifesto Band */}
      <section className="bg-surface-subtle py-20 md:py-28">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <h2 className="font-display text-[clamp(2.35rem,5.2vw,4.6rem)] leading-[1.02] font-medium tracking-[-0.02em] text-primary">
              Every appointment is unhurried, individually paced, and confirmed
              directly by our studio desk.
            </h2>
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-muted-foreground">
                No crowded waiting rooms, no surprise add-ons. See exact pricing
                in USD before you reserve.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-base font-medium text-brand-accent-text underline-offset-4 hover:underline"
              >
                <span>View full treatment menu</span>
                <ArrowUpRightIcon className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Six Service Pillars (3x2 Desktop, 2x3 Mobile/Tablet) */}
      <section className="container py-20 md:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.02em] text-primary">
            Six studio pillars
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            Choose a discipline to explore curated treatments, durations, and
            open appointment slots.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {SERVICE_CATEGORIES.map((category) => {
            const pillarImage = pillarImageMap.get(category.slug)
            return (
              <Link
                key={category.slug}
                href={`/services?category=${encodeURIComponent(category.slug)}`}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xl bg-surface-subtle p-5 transition-shadow duration-200 hover:shadow-ambient-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:aspect-[4/3] sm:p-7"
              >
                {pillarImage ? (
                  <>
                    <img
                      src={pillarImage}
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
                      pillarImage
                        ? "font-display text-2xl leading-tight font-semibold text-velour-50 sm:text-3xl lg:text-4xl"
                        : "font-display text-2xl leading-tight font-semibold text-primary sm:text-3xl lg:text-4xl"
                    }
                  >
                    {category.name}
                  </h3>
                  <p
                    className={
                      pillarImage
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

      {/* Featured Active Services */}
      <section className="bg-surface-subtle/65 py-20 md:py-28">
        <div className="container">
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.02em] text-primary">
              Featured treatments
            </h2>
            <Button
              variant="outline"
              size="lg"
              shape="pill"
              className="h-12 px-7 self-start md:self-auto"
              render={<Link href="/services" />}
              nativeButton={false}
            >
              Browse all services
            </Button>
          </div>

          {error ? (
            <ErrorPanel description={error} />
          ) : featured.length === 0 ? (
            <EmptyState
              title="Treatment menu is being updated"
              description="Our latest studio treatments will appear here shortly. Check back soon or explore the browse page."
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

      {/* Booking Ritual (Real 3-Step Sequence) */}
      <section className="container py-20 md:py-28">
        <div className="mb-12 md:mb-16">
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.02em] text-primary">
            How booking works
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {BOOKING_STEPS.map((step) => (
            <div
              key={step.number}
              className="space-y-4 border-t border-border pt-6"
            >
              <span className="font-display text-6xl leading-none font-medium text-brand-accent-text tabular-nums sm:text-7xl">
                {step.number}
              </span>
              <h3 className="font-display text-3xl leading-tight font-semibold text-primary">
                {step.title}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Studio Info & Atmosphere Conversion Split */}
      <section className="container pb-20 md:pb-28">
        <div className="grid items-center gap-10 rounded-2xl bg-surface-subtle p-6 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">
          {studioImageService ? (
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-card">
              <img
                src={studioImageService.image}
                alt="Inside Velour & Comb studio"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-[4/3] w-full rounded-xl bg-card" />
          )}

          <div className="space-y-8">
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.02em] text-primary">
              Visit our SoHo studio
            </h2>

            <div className="space-y-5 text-base">
              <div className="flex items-start gap-3">
                <MapPinIcon
                  className="mt-1 size-5 shrink-0 text-brand-accent-text"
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
                  className="mt-1 size-5 shrink-0 text-brand-accent-text"
                  aria-hidden="true"
                />
                <dl className="w-full max-w-xs space-y-1">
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

      {/* Final Monumental Conversion Band */}
      <section className="container pb-24 md:pb-32">
        <div className="flex flex-col items-start justify-between gap-10 rounded-2xl bg-primary px-8 py-14 text-primary-foreground sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:px-16 lg:py-24">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.94] font-semibold tracking-[-0.03em]">
              Reserve your next hour of calm.
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
              Create your free account to request half-hour appointment slots
              and manage every booking from one calm dashboard.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              shape="pill"
              className="h-15 bg-background px-10 text-base text-primary hover:bg-background/90 sm:h-16 sm:px-12 sm:text-lg"
              render={<Link href="/services" />}
              nativeButton={false}
            >
              Book a treatment
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
