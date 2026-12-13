"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { SearchIcon } from "lucide-react"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { SERVICE_CATEGORIES } from "@/lib/constants"
import {
  serviceSearchSchema,
  type ServiceSearchInput,
} from "@/lib/schemas/search"

export function SearchDialog({ className }: { className?: string }) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ServiceSearchInput>({
    resolver: zodResolver(serviceSearchSchema),
    defaultValues: { query: "" },
  })

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (!nextOpen) {
      reset()
    }
  }

  function onSubmit(values: ServiceSearchInput) {
    const encoded = encodeURIComponent(values.query.trim())
    setOpen(false)
    reset()
    router.push(`/services?search=${encoded}`)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setOpen(true)}
              aria-label="Search salon services"
              className={className}
            />
          }
        >
          <SearchIcon className="size-[18px]" aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>Search services</TooltipContent>
      </Tooltip>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-semibold">
            Find a treatment
          </DialogTitle>
          <DialogDescription>
            Search by service name or jump directly into a treatment pillar.
          </DialogDescription>
        </DialogHeader>

        {/* Search Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-2"
          noValidate
        >
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <SearchIcon
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                placeholder="e.g. Balayage, Hydrafacial, Hot Stone..."
                className="pl-10"
                autoFocus
                aria-invalid={Boolean(errors.query)}
                {...register("query")}
              />
            </div>
            <Button type="submit" size="default" className="h-10 px-5">
              Search
            </Button>
          </div>
          {errors.query && (
            <p className="text-xs font-medium text-destructive" role="alert">
              {errors.query.message}
            </p>
          )}
        </form>

        {/* Service Pillars */}
        <div className="space-y-2.5 pt-1">
          <p className="text-xs font-medium text-muted-foreground">
            Browse by pillar
          </p>
          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/services?category=${encodeURIComponent(category.slug)}`}
                onClick={() => setOpen(false)}
                className="rounded-full bg-surface-subtle px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-brand-accent-soft hover:text-brand-accent-text focus-visible:outline-2 focus-visible:outline-ring"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
