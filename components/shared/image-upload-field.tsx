"use client"

import * as React from "react"
import {
  CameraIcon,
  ImagePlusIcon,
  Loader2Icon,
  Trash2Icon,
  XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface ImageUploadFieldProps {
  value?: string | null
  onChange: (url: string) => void
  onUploadingChange?: (uploading: boolean) => void
  shape?: "landscape" | "avatar"
  label?: string
  error?: string
  disabled?: boolean
  className?: string
}

export function ImageUploadField({
  value,
  onChange,
  onUploadingChange,
  shape = "landscape",
  label = "Upload image",
  error,
  disabled = false,
  className,
}: ImageUploadFieldProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = React.useState(false)
  const [uploadError, setUploadError] = React.useState<string | null>(null)

  async function handleFileSelect(file: File | undefined) {
    if (!file) return
    setUploadError(null)

    if (!file.type.startsWith("image/")) {
      setUploadError("Select a valid image file (JPEG, PNG, WebP, or AVIF).")
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image must be 5 MB or smaller.")
      return
    }

    setUploading(true)
    onUploadingChange?.(true)

    try {
      const formData = new FormData()
      formData.append("image", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      const payload = (await response.json()) as {
        success?: boolean
        url?: string
        message?: string
      }

      if (!response.ok || !payload.url) {
        setUploadError(payload.message || "Image upload failed. Try again.")
        return
      }

      onChange(payload.url)
    } catch (err) {
      console.error("Image upload request failed:", err)
      setUploadError("Image upload failed. Check your connection and retry.")
    } finally {
      setUploading(false)
      onUploadingChange?.(false)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  const displayedError = uploadError || error

  return (
    <div className={cn("space-y-2.5", className)}>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
        disabled={disabled || uploading}
        className="sr-only"
        onChange={(event) => void handleFileSelect(event.target.files?.[0])}
      />

      {shape === "avatar" ? (
        <DropdownMenu>
          <DropdownMenuTrigger
            disabled={disabled || uploading}
            aria-label={value ? "Edit profile photo" : "Upload profile photo"}
            className="group relative size-24 shrink-0 overflow-hidden rounded-full bg-surface-subtle transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60"
          >
            {value ? (
              <img
                src={value}
                alt="Profile preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                <CameraIcon className="size-7" aria-hidden="true" />
              </div>
            )}

            {uploading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-background/70">
                <Loader2Icon
                  className="size-6 animate-spin text-primary"
                  aria-hidden="true"
                />
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-black/45 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <CameraIcon className="size-6" aria-hidden="true" />
              </div>
            )}
          </DropdownMenuTrigger>

          <DropdownMenuContent align="start" className="w-44">
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => inputRef.current?.click()}>
                <CameraIcon aria-hidden="true" />
                <span>{value ? "Change photo" : label}</span>
              </DropdownMenuItem>
              {value ? (
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => onChange("")}
                >
                  <Trash2Icon aria-hidden="true" />
                  <span>Remove photo</span>
                </DropdownMenuItem>
              ) : null}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <div className="space-y-3">
          {value ? (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-subtle">
              <img
                src={value}
                alt="Uploaded service preview"
                className="h-full w-full object-cover"
              />
              <div className="absolute top-3 right-3 flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  disabled={disabled || uploading}
                  onClick={() => inputRef.current?.click()}
                >
                  {uploading ? "Uploading..." : "Replace"}
                </Button>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="secondary"
                  aria-label="Remove uploaded image"
                  disabled={disabled || uploading}
                  onClick={() => onChange("")}
                >
                  <XIcon className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              disabled={disabled || uploading}
              onClick={() => inputRef.current?.click()}
              className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-surface-subtle/60 px-6 text-center transition-colors hover:border-brand-accent hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60"
            >
              {uploading ? (
                <Loader2Icon
                  className="size-8 animate-spin text-brand-accent-text"
                  aria-hidden="true"
                />
              ) : (
                <ImagePlusIcon
                  className="size-8 text-brand-accent-text"
                  aria-hidden="true"
                />
              )}
              <div className="space-y-1">
                <p className="text-sm font-medium text-primary">
                  {uploading ? "Uploading image..." : label}
                </p>
                <p className="text-xs text-muted-foreground">
                  JPEG, PNG, WebP, or AVIF up to 5 MB
                </p>
              </div>
            </button>
          )}
        </div>
      )}

      {displayedError ? (
        <p className="text-xs font-medium text-destructive" role="alert">
          {displayedError}
        </p>
      ) : null}
    </div>
  )
}
