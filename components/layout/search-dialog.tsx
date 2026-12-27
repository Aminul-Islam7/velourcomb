"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { SearchIcon, XIcon } from "lucide-react"
import { useForm, useWatch } from "react-hook-form"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ServiceSearchInput>({
    resolver: zodResolver(serviceSearchSchema),
    defaultValues: { query: "" },
  })

  const queryValue = useWatch({ control, name: "query" }) || ""

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable)

      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault()
        setOpen((prev) => !prev)
        return
      }

      if (
        event.key === "/" &&
        !isEditable &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault()
        setOpen(true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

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
        <TooltipContent className="flex items-center gap-2">
          <span>Search services</span>
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded bg-background/15 px-1.5 py-0.5 font-sans text-[10px] font-medium opacity-90">
              Ctrl K
            </kbd>
            <kbd className="rounded bg-background/15 px-1.5 py-0.5 font-sans text-[10px] font-medium opacity-90">
              /
            </kbd>
          </span>
        </TooltipContent>
      </Tooltip>

      <DialogContent className="gap-6 p-6 sm:max-w-xl sm:p-7">
        <DialogHeader className="space-y-1.5">
          <DialogTitle className="font-display text-3xl leading-none font-semibold text-primary">
            Find a treatment
          </DialogTitle>
          <DialogDescription>
            Search by name or jump straight into a category.
          </DialogDescription>
        </DialogHeader>

        {/* Pill Search Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-2"
          noValidate
        >
          <div className="flex h-12 w-full items-center gap-2 rounded-full border border-border bg-card pr-1.5 pl-4 shadow-ambient transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/15 sm:h-13 sm:pl-5">
            <SearchIcon
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search treatments..."
              autoFocus
              aria-label="Search treatments by name"
              aria-invalid={Boolean(errors.query)}
              className="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground sm:text-base [&::-webkit-search-cancel-button]:hidden"
              {...register("query")}
            />
            {queryValue ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setValue("query", "", { shouldValidate: false })}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-primary"
              >
                <XIcon className="size-4" aria-hidden="true" />
              </button>
            ) : null}
            <Button
              type="submit"
              size="sm"
              shape="pill"
              className="h-9 shrink-0 px-4 sm:h-10 sm:px-5"
            >
              Search
            </Button>
          </div>
          {errors.query && (
            <p
              className="px-2 text-xs font-medium text-destructive"
              role="alert"
            >
              {errors.query.message}
            </p>
          )}
        </form>

        {/* Categories */}
        <div className="space-y-3">
          <p className="text-xs font-medium text-muted-foreground">
            Browse by category
          </p>
          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/services?category=${encodeURIComponent(category.slug)}`}
                onClick={() => setOpen(false)}
                className="rounded-full bg-surface-subtle px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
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
