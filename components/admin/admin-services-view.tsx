"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2Icon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorPanel } from "@/components/shared/error-panel"
import { ImageUploadField } from "@/components/shared/image-upload-field"
import { TableRowsSkeleton } from "@/components/shared/page-skeletons"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { apiRequest } from "@/lib/api"
import { getClientJwtToken } from "@/lib/auth-client"
import { SERVICE_CATEGORIES } from "@/lib/constants"
import { formatDuration, formatUsd } from "@/lib/format"
import { serviceFormSchema, type ServiceFormInput } from "@/lib/schemas/service"
import type { Service } from "@/lib/types/api"

export function AdminServicesView() {
  const [services, setServices] = React.useState<Service[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<Service | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<Service | null>(null)
  const [deleting, setDeleting] = React.useState(false)
  const [uploading, setUploading] = React.useState(false)
  const [formError, setFormError] = React.useState<string | null>(null)

  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ServiceFormInput>({
    resolver: zodResolver(serviceFormSchema),
    mode: "onBlur",
    defaultValues: {
      title: "",
      category: SERVICE_CATEGORIES[0].slug,
      description: "",
      price: 0,
      duration: 60,
      image: "",
      status: "active",
      isFeatured: false,
    },
  })

  const imageValue = useWatch({ control, name: "image" }) || ""
  const categoryValue = useWatch({ control, name: "category" })
  const statusValue = useWatch({ control, name: "status" })
  const featuredValue = useWatch({ control, name: "isFeatured" })

  const loadServices = React.useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const token = await getClientJwtToken()
      if (!token) {
        setError("Session expired. Please log in again.")
        return
      }
      const data = await apiRequest<Service[]>("/api/services/admin", { token })
      setServices(data)
    } catch (err) {
      console.error("Failed to fetch admin services:", err)
      setError("Could not load salon services right now.")
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    let active = true
    getClientJwtToken()
      .then((token) => {
        if (!token) {
          throw new Error("Session expired. Please log in again.")
        }
        return apiRequest<Service[]>("/api/services/admin", { token })
      })
      .then((data) => {
        if (active) setServices(data)
      })
      .catch((err) => {
        console.error("Failed to fetch admin services:", err)
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load salon services right now."
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  function openCreate() {
    setEditing(null)
    setFormError(null)
    reset({
      title: "",
      category: SERVICE_CATEGORIES[0].slug,
      description: "",
      price: 0,
      duration: 60,
      image: "",
      status: "active",
      isFeatured: false,
    })
    setSheetOpen(true)
  }

  function openEdit(service: Service) {
    setEditing(service)
    setFormError(null)
    reset({
      title: service.title,
      category: service.category,
      description: service.description,
      price: service.price,
      duration: service.duration,
      image: service.image,
      status: service.status,
      isFeatured: service.isFeatured,
    })
    setSheetOpen(true)
  }

  async function onSubmit(values: ServiceFormInput) {
    setFormError(null)
    try {
      const token = await getClientJwtToken()
      if (!token) {
        setFormError("Session expired. Please log in again.")
        return
      }

      if (editing) {
        const updated = await apiRequest<Service>(
          `/api/services/${editing._id}`,
          {
            method: "PATCH",
            token,
            body: values,
          }
        )
        setServices((prev) =>
          prev.map((item) => (item._id === updated._id ? updated : item))
        )
        toast.success("Service updated")
      } else {
        const created = await apiRequest<Service>("/api/services", {
          method: "POST",
          token,
          body: values,
        })
        setServices((prev) => [created, ...prev])
        toast.success("Service added")
      }

      setSheetOpen(false)
    } catch (err) {
      console.error("Save service failed:", err)
      setFormError(
        err instanceof Error
          ? err.message
          : "Could not save this service. Please try again."
      )
    }
  }

  async function handleToggleStatus(service: Service) {
    const nextStatus = service.status === "active" ? "inactive" : "active"
    try {
      const token = await getClientJwtToken()
      if (!token) return
      const updated = await apiRequest<Service>(
        `/api/services/${service._id}`,
        {
          method: "PATCH",
          token,
          body: { status: nextStatus },
        }
      )
      setServices((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      )
    } catch (err) {
      console.error("Status toggle failed:", err)
      toast.error("Could not update service status")
    }
  }

  async function handleToggleFeatured(service: Service) {
    try {
      const token = await getClientJwtToken()
      if (!token) return
      const updated = await apiRequest<Service>(
        `/api/services/${service._id}`,
        {
          method: "PATCH",
          token,
          body: { isFeatured: !service.isFeatured },
        }
      )
      setServices((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      )
    } catch (err) {
      console.error("Featured toggle failed:", err)
      toast.error("Could not update featured state")
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      const token = await getClientJwtToken()
      if (!token) return
      await apiRequest(`/api/services/${deleteTarget._id}`, {
        method: "DELETE",
        token,
      })
      setServices((prev) =>
        prev.filter((item) => item._id !== deleteTarget._id)
      )
      setDeleteTarget(null)
      toast.success("Service deleted")
    } catch (err) {
      console.error("Delete service failed:", err)
      toast.error("Could not delete service")
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-primary sm:text-5xl">
            Manage services
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Add treatments with uploaded imagery, toggle visibility, and curate
            featured items.
          </p>
        </div>
        <Button
          type="button"
          size="lg"
          shape="pill"
          onClick={openCreate}
          className="h-12 px-7 self-start sm:self-auto"
        >
          <PlusIcon className="size-4" aria-hidden="true" />
          <span>Add service</span>
        </Button>
      </div>

      {loading ? (
        <TableRowsSkeleton rows={5} />
      ) : error ? (
        <ErrorPanel
          description={error}
          action={
            <Button
              variant="outline"
              shape="pill"
              onClick={() => void loadServices()}
            >
              Retry
            </Button>
          }
        />
      ) : services.length === 0 ? (
        <EmptyState
          title="No services yet"
          description="Add your first salon treatment to publish it on the storefront."
          action={
            <Button size="lg" shape="pill" onClick={openCreate}>
              Add service
            </Button>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-card shadow-ambient">
          {/* Mobile Stacked List */}
          <div className="divide-y divide-border md:hidden">
            {services.map((service) => (
              <div key={service._id} className="space-y-3 p-4">
                <div className="flex items-start gap-3">
                  <div className="aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg bg-surface-subtle">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-xs font-medium text-brand-accent-text">
                      {service.category}
                    </p>
                    <p className="font-medium text-primary">{service.title}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground tabular-nums">
                      <span className="font-semibold text-primary">
                        {formatUsd(service.price)}
                      </span>
                      <span>{formatDuration(service.duration)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => void handleToggleStatus(service)}
                      aria-label={`Toggle status for ${service.title}`}
                    >
                      <StatusBadge status={service.status} />
                    </button>
                    <label className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Switch
                        checked={service.isFeatured}
                        onCheckedChange={() =>
                          void handleToggleFeatured(service)
                        }
                        aria-label={`Mark ${service.title} as featured`}
                      />
                      <span>Featured</span>
                    </label>
                  </div>
                  <div className="inline-flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Edit ${service.title}`}
                      onClick={() => openEdit(service)}
                    >
                      <PencilIcon className="size-4" aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Delete ${service.title}`}
                      onClick={() => setDeleteTarget(service)}
                    >
                      <Trash2Icon
                        className="size-4 text-destructive"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Treatment</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Featured</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {services.map((service) => (
                  <TableRow key={service._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="aspect-[4/3] w-16 shrink-0 overflow-hidden rounded-lg bg-surface-subtle">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="max-w-[220px] truncate font-medium text-primary lg:max-w-[280px]">
                          {service.title}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {service.category}
                    </TableCell>
                    <TableCell className="font-semibold text-primary tabular-nums">
                      {formatUsd(service.price)}
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {formatDuration(service.duration)}
                    </TableCell>
                    <TableCell>
                      <button
                        type="button"
                        onClick={() => void handleToggleStatus(service)}
                        aria-label={`Toggle status for ${service.title}`}
                      >
                        <StatusBadge status={service.status} />
                      </button>
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={service.isFeatured}
                        onCheckedChange={() =>
                          void handleToggleFeatured(service)
                        }
                        aria-label={`Mark ${service.title} as featured`}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Edit ${service.title}`}
                          onClick={() => openEdit(service)}
                        >
                          <PencilIcon className="size-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Delete ${service.title}`}
                          onClick={() => setDeleteTarget(service)}
                        >
                          <Trash2Icon
                            className="size-4 text-destructive"
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      {/* Create / Edit Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent
          side="right"
          className="flex w-full flex-col overflow-y-auto sm:max-w-xl"
        >
          <SheetHeader className="pb-4">
            <SheetTitle className="font-display text-3xl font-semibold text-primary">
              {editing ? "Edit service" : "Add new service"}
            </SheetTitle>
            <SheetDescription>
              Upload a real photo of the treatment and set transparent USD
              pricing.
            </SheetDescription>
          </SheetHeader>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-1 flex-col gap-5 px-4 pb-8"
            noValidate
          >
            {formError ? (
              <div
                role="alert"
                className="rounded-xl bg-status-cancelled-bg px-4 py-3 text-sm font-medium text-status-cancelled-fg"
              >
                {formError}
              </div>
            ) : null}

            <div className="space-y-2">
              <Label>Service photo</Label>
              <ImageUploadField
                value={imageValue}
                onChange={(url) =>
                  setValue("image", url, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                onUploadingChange={setUploading}
                label="Upload service image"
                error={errors.image?.message}
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="svc-name">Service name</Label>
              <Input
                id="svc-name"
                className="h-11"
                placeholder="e.g. Signature Balayage"
                aria-invalid={Boolean(errors.title)}
                {...register("title")}
              />
              {errors.title ? (
                <p className="text-xs font-medium text-destructive" role="alert">
                  {errors.title.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label>Service pillar</Label>
              <Select
                value={categoryValue}
                onValueChange={(value) => {
                  if (typeof value === "string") {
                    setValue("category", value, { shouldValidate: true })
                  }
                }}
              >
                <SelectTrigger className="h-11 w-full">
                  <SelectValue placeholder="Select a pillar" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_CATEGORIES.map((category) => (
                    <SelectItem key={category.slug} value={category.slug}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category ? (
                <p className="text-xs font-medium text-destructive" role="alert">
                  {errors.category.message}
                </p>
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="svc-price">Price (USD)</Label>
                <Input
                  id="svc-price"
                  type="number"
                  min={1}
                  step="0.01"
                  className="h-11 tabular-nums"
                  aria-invalid={Boolean(errors.price)}
                  {...register("price", { valueAsNumber: true })}
                />
                {errors.price ? (
                  <p
                    className="text-xs font-medium text-destructive"
                    role="alert"
                  >
                    {errors.price.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="svc-duration">Duration (min)</Label>
                <Input
                  id="svc-duration"
                  type="number"
                  min={5}
                  step={5}
                  className="h-11 tabular-nums"
                  aria-invalid={Boolean(errors.duration)}
                  {...register("duration", { valueAsNumber: true })}
                />
                {errors.duration ? (
                  <p
                    className="text-xs font-medium text-destructive"
                    role="alert"
                  >
                    {errors.duration.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="svc-desc">Description</Label>
              <Textarea
                id="svc-desc"
                rows={4}
                placeholder="Describe what the client receives during this treatment..."
                aria-invalid={Boolean(errors.description)}
                {...register("description")}
              />
              {errors.description ? (
                <p className="text-xs font-medium text-destructive" role="alert">
                  {errors.description.message}
                </p>
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-xl bg-surface-subtle p-4">
              <label className="flex items-center justify-between gap-2 text-sm font-medium text-primary">
                <span>Active</span>
                <Switch
                  checked={statusValue === "active"}
                  onCheckedChange={(checked) =>
                    setValue("status", checked ? "active" : "inactive")
                  }
                />
              </label>
              <label className="flex items-center justify-between gap-2 text-sm font-medium text-primary">
                <span>Featured</span>
                <Switch
                  checked={Boolean(featuredValue)}
                  onCheckedChange={(checked) =>
                    setValue("isFeatured", Boolean(checked))
                  }
                />
              </label>
            </div>

            <div className="mt-auto flex items-center justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                shape="pill"
                onClick={() => setSheetOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="lg"
                shape="pill"
                disabled={isSubmitting || uploading}
              >
                {isSubmitting ? (
                  <>
                    <Loader2Icon
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Saving...</span>
                  </>
                ) : editing ? (
                  "Save changes"
                ) : (
                  "Create service"
                )}
              </Button>
            </div>
          </form>
        </SheetContent>
      </Sheet>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        title="Delete this service?"
        description={`"${deleteTarget?.title || ""}" will be removed from the catalog permanently.`}
        confirmLabel="Delete service"
        destructive
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  )
}
