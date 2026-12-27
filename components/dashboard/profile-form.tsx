"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckCircle2Icon, Loader2Icon } from "lucide-react"
import { useForm, useWatch } from "react-hook-form"

import { ImageUploadField } from "@/components/shared/image-upload-field"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { apiRequest } from "@/lib/api"
import { authClient, getClientJwtToken } from "@/lib/auth-client"
import { profileSchema, type ProfileInput } from "@/lib/schemas/profile"

export function ProfileForm({
  user,
}: {
  user: {
    name: string
    email: string
    phone?: string | null
    image?: string | null
    role: string
  }
}) {
  const router = useRouter()
  const [uploading, setUploading] = React.useState(false)
  const [savedMessage, setSavedMessage] = React.useState<string | null>(null)
  const [formError, setFormError] = React.useState<string | null>(null)

  const {
    register,
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    mode: "onBlur",
    defaultValues: {
      name: user.name,
      phone: user.phone || "",
      image: user.image || "",
    },
  })

  const imageValue = useWatch({ control, name: "image" }) || ""

  async function onSubmit(values: ProfileInput) {
    setFormError(null)
    setSavedMessage(null)

    try {
      const token = await getClientJwtToken()
      if (!token) {
        setFormError("Session expired. Please log in again.")
        return
      }

      await apiRequest("/api/users/me", {
        method: "PATCH",
        token,
        body: {
          name: values.name,
          phone: values.phone,
          image: values.image || null,
        },
      })

      await authClient.getSession({ query: { disableCookieCache: true } })
      reset(values)
      setSavedMessage("Profile updated.")
      router.refresh()
    } catch (err) {
      console.error("Profile update failed:", err)
      setFormError(
        err instanceof Error
          ? err.message
          : "Could not save profile changes. Please try again."
      )
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-3xl rounded-2xl bg-card p-6 shadow-ambient sm:p-8 lg:p-10"
      noValidate
    >
      {/* Identity Header */}
      <div className="flex flex-col gap-5 border-b border-border pb-7 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <ImageUploadField
            value={imageValue}
            onChange={(url) => setValue("image", url, { shouldDirty: true })}
            onUploadingChange={setUploading}
            shape="avatar"
            label="Upload photo"
            disabled={isSubmitting}
          />
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="truncate font-display text-2xl font-semibold text-primary sm:text-3xl">
                {user.name}
              </h2>
              <Badge variant="secondary" className="capitalize">
                {user.role}
              </Badge>
            </div>
            <p className="truncate text-sm text-muted-foreground">
              {user.email}
            </p>
          </div>
        </div>
      </div>

      {/* Inline Status */}
      {formError ? (
        <div
          role="alert"
          className="mt-6 rounded-xl bg-status-cancelled-bg px-4 py-3 text-sm font-medium text-status-cancelled-fg"
        >
          {formError}
        </div>
      ) : null}

      {savedMessage && !isDirty ? (
        <div
          role="status"
          className="mt-6 flex items-center gap-2 rounded-xl bg-status-confirmed-bg px-4 py-3 text-sm font-medium text-status-confirmed-fg"
        >
          <CheckCircle2Icon className="size-4 shrink-0" aria-hidden="true" />
          <span>{savedMessage}</span>
        </div>
      ) : null}

      {/* Personal Details */}
      <div className="grid gap-6 py-7 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="profile-name">Full name</Label>
          <Input
            id="profile-name"
            type="text"
            autoComplete="name"
            className="h-12 text-base"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          {errors.name ? (
            <p className="text-xs font-medium text-destructive" role="alert">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="profile-email">Email</Label>
          <Input
            id="profile-email"
            type="email"
            value={user.email}
            disabled
            className="h-12 bg-surface-subtle text-base"
          />
          <p className="text-xs text-muted-foreground">
            Your email cannot be changed.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="profile-phone">Phone (optional)</Label>
          <Input
            id="profile-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (212) 555-0194"
            className="h-12 text-base"
            aria-invalid={Boolean(errors.phone)}
            {...register("phone")}
          />
          {errors.phone ? (
            <p className="text-xs font-medium text-destructive" role="alert">
              {errors.phone.message}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">
              Used for booking updates and confirmations.
            </p>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          {isDirty ? "You have unsaved changes." : "All changes saved."}
        </p>
        <div className="flex items-center gap-3">
          {isDirty ? (
            <Button
              type="button"
              variant="ghost"
              size="lg"
              shape="pill"
              disabled={isSubmitting || uploading}
              onClick={() => {
                reset()
                setFormError(null)
              }}
              className="h-11 px-5"
            >
              Discard
            </Button>
          ) : null}
          <Button
            type="submit"
            size="lg"
            shape="pill"
            disabled={isSubmitting || uploading || !isDirty}
            className="h-11 flex-1 px-8 sm:flex-none"
          >
            {isSubmitting ? (
              <>
                <Loader2Icon
                  className="size-4 animate-spin"
                  aria-hidden="true"
                />
                <span>Saving...</span>
              </>
            ) : (
              "Save changes"
            )}
          </Button>
        </div>
      </div>
    </form>
  )
}
