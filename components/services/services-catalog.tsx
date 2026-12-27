"use client"

import * as React from "react"

import {
  ArrowUpDownIcon,
  CheckIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  XIcon,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { apiRequest, buildServicesQuery } from "@/lib/api"
import { useRouter, useSearchParams } from "next/navigation"

import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import { SERVICE_CATEGORIES } from "@/lib/constants"
import type { Service } from "@/lib/types/api"
import { ServiceCard } from "@/components/shared/service-card"
import { ServiceGridSkeleton } from "@/components/shared/page-skeletons"
import { cn } from "@/lib/utils"

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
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
  const [filterSheetOpen, setFilterSheetOpen] = React.useState(false)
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

  const activeSortLabel =
    SORT_OPTIONS.find((option) => option.value === activeSort)?.label ??
    "Newest"

  const hasFilters =
    Boolean(activeSearch) || activeCategory !== "All" || activeSort !== "newest"

  const countLabel = loading
    ? "Updating..."
    : `${services.length} ${services.length === 1 ? "result" : "results"}`

  function renderSortMenu(triggerClassName: string, compactLabel?: string) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          className={triggerClassName}
          aria-label={`Sort treatments: ${activeSortLabel}`}
        >
          <span className="inline-flex items-center gap-2">
            <ArrowUpDownIcon
              className="size-3.5 opacity-80 sm:size-4"
              aria-hidden="true"
            />
            <span>{compactLabel ?? activeSortLabel}</span>
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 p-1.5">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="px-2.5 py-1.5 text-xs font-medium text-muted-foreground">
              Sort by
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {SORT_OPTIONS.map((option) => {
              const selected = activeSort === option.value
              return (
                <DropdownMenuItem
                  key={option.value}
                  onClick={() => updateQuery({ sort: option.value })}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-2.5 py-2 text-sm",
                    selected && "font-medium text-primary"
                  )}
                >
                  <span>{option.label}</span>
                  {selected ? (
                    <CheckIcon
                      className="size-4 text-brand-accent-text"
                      aria-hidden="true"
                    />
                  ) : null}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Search + Desktop Sort Row */}
      <search className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <form
            onSubmit={handleSearchSubmit}
            className="flex h-12 w-full items-center gap-2 rounded-full border border-border bg-card pr-1.5 pl-4 shadow-ambient transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/15 sm:h-13 sm:flex-1 sm:pl-5"
          >
            <SearchIcon
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchDraft}
              onChange={(event) => setSearchDraft(event.target.value)}
              placeholder="Search treatments..."
              aria-label="Search treatments by name"
              className="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground sm:text-base [&::-webkit-search-cancel-button]:hidden"
            />
            {searchDraft ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchDraft("")
                  updateQuery({ search: "" })
                }}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-primary"
              >
                <XIcon className="size-4" aria-hidden="true" />
              </button>
            ) : (
              <span
                className="hidden shrink-0 items-center gap-1 pr-1 text-muted-foreground sm:inline-flex"
                aria-hidden="true"
              >
                <kbd className="rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-sans text-[11px] font-medium">
                  Ctrl K
                </kbd>
                <kbd className="rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-sans text-[11px] font-medium">
                  /
                </kbd>
              </span>
            )}
            <Button
              type="submit"
              size="sm"
              shape="pill"
              className="h-9 shrink-0 px-4 sm:h-10 sm:px-5"
            >
              Search
            </Button>
          </form>

          {/* Desktop Sort Pill */}
          <div className="hidden sm:block">
            {renderSortMenu(
              "inline-flex h-13 shrink-0 items-center justify-between gap-3 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground shadow-ambient transition-colors outline-none hover:bg-foreground/5 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20 sm:min-w-[180px]"
            )}
          </div>
        </div>

        {/* Mobile Compact Bar: Count + Filter Sheet + Sort Dropdown */}
        <div className="flex items-center justify-between gap-2 sm:hidden">
          <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground tabular-nums">
            <span className="whitespace-nowrap">{countLabel}</span>
            {hasFilters ? (
              <button
                type="button"
                onClick={handleClearAll}
                className="shrink-0 font-medium text-brand-accent-text underline-offset-4 hover:underline"
              >
                Reset
              </button>
            ) : null}
          </div>

          <div className="flex min-w-0 items-center justify-end gap-1.5">
            <Sheet open={filterSheetOpen} onOpenChange={setFilterSheetOpen}>
              <SheetTrigger
                render={
                  <button
                    type="button"
                    aria-label="Filter treatments by category"
                    className={cn(
                      "inline-flex h-9 min-w-0 max-w-[148px] items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                      activeCategory !== "All"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:bg-foreground/5"
                    )}
                  />
                }
              >
                <SlidersHorizontalIcon
                  className="size-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">
                  {activeCategory === "All"
                    ? "Select Category"
                    : activeCategory}
                </span>
              </SheetTrigger>

              <SheetContent
                side="bottom"
                className="rounded-t-2xl px-6 pt-6 pb-8"
              >
                <SheetHeader className="mb-4 p-0 text-left">
                  <SheetTitle className="font-display text-2xl font-semibold text-primary">
                    Category
                  </SheetTitle>
                  <SheetDescription>
                    Choose a service category to narrow results.
                  </SheetDescription>
                </SheetHeader>
                <div className="flex flex-wrap gap-2">
                  {["All", ...SERVICE_CATEGORIES.map((c) => c.slug)].map(
                    (category) => {
                      const selected = activeCategory === category
                      return (
                        <button
                          key={category}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            updateQuery({ category })
                            setFilterSheetOpen(false)
                          }}
                          className={cn(
                            "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                            selected
                              ? "bg-primary text-primary-foreground"
                              : "bg-surface-subtle text-foreground hover:bg-foreground/10"
                          )}
                        >
                          {category}
                        </button>
                      )
                    }
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {renderSortMenu(
              cn(
                "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors outline-none focus-visible:border-ring",
                activeSort !== "newest"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-foreground/5"
              ),
              activeSort === "newest"
                ? "Sort"
                : activeSort === "price_asc"
                  ? "Low–High"
                  : "High–Low"
            )}
          </div>
        </div>

        {/* Desktop Category Pills + Results Summary */}
        <div className="hidden sm:flex sm:flex-col sm:gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {["All", ...SERVICE_CATEGORIES.map((c) => c.slug)].map(
              (category) => {
                const selected = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateQuery({ category })}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
                      selected
                        ? "bg-primary text-primary-foreground shadow-ambient"
                        : "bg-secondary text-foreground hover:bg-foreground/10"
                    )}
                  >
                    {category}
                  </button>
                )
              }
            )}
          </div>

          <div className="flex shrink-0 items-center gap-3 text-sm text-muted-foreground tabular-nums">
            <span>{countLabel}</span>
            {hasFilters ? (
              <button
                type="button"
                onClick={handleClearAll}
                className="font-medium text-brand-accent-text underline-offset-4 hover:underline"
              >
                Reset
              </button>
            ) : null}
          </div>
        </div>
      </search>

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
          description="Try a different keyword, choose another category, or reset your filters to view all treatments."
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
