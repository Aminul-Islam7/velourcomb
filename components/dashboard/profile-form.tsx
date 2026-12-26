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
    formState: { errors, isSubmitting },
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
      className="max-w-2xl space-y-7 rounded-2xl bg-card p-6 shadow-ambient sm:p-8"
      noValidate
    >
      <div className="space-y-2">
        <Label>Profile photo</Label>
        <ImageUploadField
          value={imageValue}
          onChange={(url) => setValue("image", url, { shouldDirty: true })}
          onUploadingChange={setUploading}
          shape="avatar"
          label="Upload photo"
          disabled={isSubmitting}
        />
      </div>

      {formError ? (
        <div
          role="alert"
          className="rounded-xl bg-status-cancelled-bg px-4 py-3 text-sm font-medium text-status-cancelled-fg"
        >
          {formError}
        </div>
      ) : null}

      {savedMessage ? (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl bg-status-confirmed-bg px-4 py-3 text-sm font-medium text-status-confirmed-fg"
        >
          <CheckCircle2Icon className="size-4 shrink-0" aria-hidden="true" />
          <span>{savedMessage}</span>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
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
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Account role</span>
          <Badge variant="secondary" className="capitalize">
            {user.role}
          </Badge>
        </div>
        <Button
          type="submit"
          size="lg"
          shape="pill"
          disabled={isSubmitting || uploading}
          className="h-12 px-8"
        >
          {isSubmitting ? (
            <>
              <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
              <span>Saving...</span>
            </>
          ) : (
            "Save changes"
          )}
        </Button>
      </div>
    </form>
  )
}
