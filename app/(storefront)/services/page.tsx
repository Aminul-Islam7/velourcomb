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
    <section className="min-h-[calc(100svh-4rem)] bg-background py-8 md:py-10 lg:py-12">
      <div className="container">
        <h1 className="sr-only">Browse treatments</h1>
        <React.Suspense fallback={<ServiceGridSkeleton count={6} />}>
          <ServicesCatalog initialServices={services} initialError={error} />
        </React.Suspense>
      </div>
    </section>
  )
}
