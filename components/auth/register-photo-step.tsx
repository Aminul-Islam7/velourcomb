"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Loader2Icon } from "lucide-react"

import { ImageUploadField } from "@/components/shared/image-upload-field"
import { Button } from "@/components/ui/button"
import { apiRequest } from "@/lib/api"
import { authClient, getClientJwtToken } from "@/lib/auth-client"

export function RegisterPhotoStep({
  initialName,
  initialImage,
}: {
  initialName: string
  initialImage?: string | null
}) {
  const router = useRouter()
  const [imageUrl, setImageUrl] = React.useState(initialImage || "")
  const [uploading, setUploading] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function handleSave() {
    if (!imageUrl) {
      router.push("/dashboard")
      router.refresh()
      return
    }

    setError(null)
    setSaving(true)

    try {
      const token = await getClientJwtToken()
      if (!token) {
        setError("Session expired. Please log in again.")
        return
      }

      await apiRequest("/api/users/me", {
        method: "PATCH",
        token,
        body: { image: imageUrl },
      })

      await authClient.getSession({ query: { disableCookieCache: true } })
      router.push("/dashboard")
      router.refresh()
    } catch (err) {
      console.error("Failed to save profile photo:", err)
      setError(
        err instanceof Error
          ? err.message
          : "Could not save your profile photo. Please try again."
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-medium text-brand-accent-text">
          Account created
        </p>
        <h1 className="font-display text-5xl leading-[0.98] font-semibold tracking-[-0.02em] text-primary sm:text-6xl">
          Add a profile photo
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Welcome, {initialName}. Upload an optional photo so our studio team
          recognizes you at check-in. You can update this anytime in your
          profile.
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-xl bg-status-cancelled-bg px-4 py-3 text-sm font-medium text-status-cancelled-fg"
        >
          {error}
        </div>
      ) : null}

      <div className="rounded-xl bg-surface-subtle p-6">
        <ImageUploadField
          value={imageUrl}
          onChange={setImageUrl}
          onUploadingChange={setUploading}
          shape="avatar"
          label="Upload profile photo"
          disabled={saving}
        />
      </div>

      <div className="flex flex-col gap-3">
        <Button
          type="button"
          size="lg"
          shape="pill"
          disabled={saving || uploading}
          onClick={() => void handleSave()}
          className="h-13 w-full text-base"
        >
          {saving ? (
            <>
              <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
              <span>Saving photo...</span>
            </>
          ) : imageUrl ? (
            "Save and continue"
          ) : (
            "Continue to dashboard"
          )}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="lg"
          shape="pill"
          disabled={saving || uploading}
          onClick={() => {
            router.push("/dashboard")
            router.refresh()
          }}
          className="h-12 w-full"
        >
          Skip for now
        </Button>
      </div>
    </div>
  )
}
