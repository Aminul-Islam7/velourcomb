import * as React from "react"
import type { Metadata } from "next"

import { ServicesCatalog } from "@/components/services/services-catalog"
import { ServiceGridSkeleton } from "@/components/shared/page-skeletons"
import { apiRequest, buildServicesQuery } from "@/lib/api"
import type { Service } from "@/lib/types/api"

export const metadata: Metadata = {
  title: "Browse Services",
  description:
    "Explore hair, skin, nails, makeup, grooming, and spa treatments at Velour & Comb with clear USD pricing and durations.",
}

export const dynamic = "force-dynamic"

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string; sort?: string }>
}) {
  const params = await searchParams
  const qs = buildServicesQuery({
    search: params.search,
    category: params.category,
    sort: params.sort,
  })

  let services: Service[] = []
  let error: string | null = null

  try {
    services = await apiRequest<Service[]>(`/api/services${qs}`, {
      cache: "no-store",
    })
  } catch (err) {
    console.error("Failed to fetch services page:", err)
    error = "Could not load treatments right now. Please try again shortly."
  }

  return (
    <section className="container py-12 md:py-16 lg:py-20">
      <div className="mb-10 max-w-3xl space-y-4 md:mb-14">
        <h1 className="font-display text-[clamp(3.25rem,8vw,6.75rem)] leading-[0.92] font-semibold tracking-[-0.03em] text-primary">
          Treatments
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Filter across six curated pillars, search by service name, or sort by
          price to plan your next studio visit.
        </p>
      </div>

      <React.Suspense fallback={<ServiceGridSkeleton count={6} />}>
        <ServicesCatalog initialServices={services} initialError={error} />
      </React.Suspense>
    </section>
  )
}
