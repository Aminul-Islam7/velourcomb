"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { SearchIcon, XIcon } from "lucide-react"

import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import { ServiceGridSkeleton } from "@/components/shared/page-skeletons"
import { ServiceCard } from "@/components/shared/service-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { apiRequest, buildServicesQuery } from "@/lib/api"
import { SERVICE_CATEGORIES } from "@/lib/constants"
import type { Service } from "@/lib/types/api"
import { cn } from "@/lib/utils"

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "price_asc", label: "Price: Low to high" },
  { value: "price_desc", label: "Price: High to low" },
] as const

export function ServicesCatalog({
  initialServices,
  initialError,
}: {
  initialServices: Service[]
  initialError: string | null
}) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const activeSearch = searchParams.get("search") || ""
  const activeCategory = searchParams.get("category") || "All"
  const activeSort = searchParams.get("sort") || "newest"

  const [searchDraft, setSearchDraft] = React.useState(activeSearch)
  const [prevSearch, setPrevSearch] = React.useState(activeSearch)
  const [services, setServices] = React.useState<Service[]>(initialServices)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(initialError)
  const isFirstRender = React.useRef(true)

  if (activeSearch !== prevSearch) {
    setPrevSearch(activeSearch)
    setSearchDraft(activeSearch)
  }

  const updateQuery = React.useCallback(
    (next: { search?: string; category?: string; sort?: string }) => {
      const qs = buildServicesQuery({
        search: next.search ?? activeSearch,
        category: next.category ?? activeCategory,
        sort: next.sort ?? activeSort,
      })
      router.replace(`/services${qs}`, { scroll: false })
    },
    [activeCategory, activeSearch, activeSort, router]
  )

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    const controller = new AbortController()
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const qs = buildServicesQuery({
          search: activeSearch,
          category: activeCategory,
          sort: activeSort,
        })
        const data = await apiRequest<Service[]>(`/api/services${qs}`, {
          signal: controller.signal,
        })
        setServices(data)
      } catch (err) {
        if ((err as Error).name === "AbortError") return
        console.error("Failed to fetch filtered services:", err)
        setError("Could not load treatments. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    void load()
    return () => controller.abort()
  }, [activeCategory, activeSearch, activeSort])

  function handleSearchSubmit(event: React.FormEvent) {
    event.preventDefault()
    updateQuery({ search: searchDraft })
  }

  function handleClearAll() {
    setSearchDraft("")
    router.replace("/services", { scroll: false })
  }

  const hasFilters =
    Boolean(activeSearch) ||
    activeCategory !== "All" ||
    activeSort !== "newest"

  return (
    <div className="space-y-10">
      {/* Search & Sort Controls */}
      <search className="space-y-6 rounded-2xl bg-surface-subtle p-5 sm:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-1 items-center gap-2.5"
          >
            <div className="relative flex-1">
              <SearchIcon
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchDraft}
                onChange={(event) => setSearchDraft(event.target.value)}
                placeholder="Search treatments by name..."
                aria-label="Search treatments by name"
                className="h-12 bg-background pl-11 text-base"
              />
            </div>
            <Button type="submit" size="lg" shape="pill" className="h-12 px-6">
              Search
            </Button>
          </form>

          <div className="flex items-center gap-3">
            <Select
              value={activeSort}
              onValueChange={(value) => {
                if (typeof value === "string") {
                  updateQuery({ sort: value })
                }
              }}
            >
              <SelectTrigger
                className="h-12 w-full bg-background md:w-52"
                aria-label="Sort treatments by price"
              >
                <SelectValue placeholder="Sort treatments" />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleClearAll}
                className="shrink-0"
              >
                <XIcon className="size-4" aria-hidden="true" />
                <span>Clear</span>
              </Button>
            ) : null}
          </div>
        </div>

        {/* Category Pillar Pills */}
        <div className="flex flex-wrap gap-2">
          {["All", ...SERVICE_CATEGORIES.map((c) => c.slug)].map((category) => {
            const selected = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => updateQuery({ category })}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-foreground hover:bg-velour-200/70 dark:hover:bg-velour-800/80"
                )}
              >
                {category}
              </button>
            )
          })}
        </div>
      </search>

      {/* Results Count */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground tabular-nums">
          {loading
            ? "Updating treatments..."
            : `${services.length} ${services.length === 1 ? "treatment" : "treatments"} available`}
        </p>
      </div>

      {/* Results Grid */}
      {loading ? (
        <ServiceGridSkeleton count={6} />
      ) : error ? (
        <ErrorPanel
          description={error}
          action={
            <Button
              type="button"
              variant="outline"
              shape="pill"
              onClick={() => router.refresh()}
            >
              Retry
            </Button>
          }
        />
      ) : services.length === 0 ? (
        <EmptyState
          title="No matching treatments"
          description="Try a different keyword, choose another pillar, or clear your active filters to view all studio services."
          action={
            <Button
              type="button"
              size="lg"
              shape="pill"
              onClick={handleClearAll}
            >
              Show all treatments
            </Button>
          }
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>
      )}
    </div>
  )
}
