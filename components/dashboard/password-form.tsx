"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  CheckCircle2Icon,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
} from "lucide-react"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth-client"
import {
  changePasswordSchema,
  type ChangePasswordInput,
} from "@/lib/schemas/profile"

export function PasswordForm() {
  const [showCurrent, setShowCurrent] = React.useState(false)
  const [showNew, setShowNew] = React.useState(false)
  const [savedMessage, setSavedMessage] = React.useState<string | null>(null)
  const [formError, setFormError] = React.useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    mode: "onBlur",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
    },
  })

  async function onSubmit(values: ChangePasswordInput) {
    setFormError(null)
    setSavedMessage(null)

    const { error } = await authClient.changePassword({
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
      revokeOtherSessions: false,
    })

    if (error) {
      setFormError(
        error.message ||
          "Could not update your password. Check your current password and try again."
      )
      return
    }

    reset()
    setShowCurrent(false)
    setShowNew(false)
    setSavedMessage("Password updated successfully.")
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-3xl rounded-2xl bg-card p-6 shadow-ambient sm:p-8 lg:p-10"
      noValidate
    >
      {/* Header */}
      <div className="space-y-1 border-b border-border pb-6">
        <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
          Password
        </h2>
        <p className="text-sm text-muted-foreground">
          Update the password you use to sign in to Velour &amp; Comb.
        </p>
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

      {/* Password Fields */}
      <div className="grid gap-6 py-7 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="current-password">Current password</Label>
          <div className="relative">
            <Input
              id="current-password"
              type={showCurrent ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter current password"
              className="h-12 pr-11 text-base"
              aria-invalid={Boolean(errors.currentPassword)}
              {...register("currentPassword")}
            />
            <button
              type="button"
              onClick={() => setShowCurrent((prev) => !prev)}
              aria-label={showCurrent ? "Hide password" : "Show password"}
              aria-pressed={showCurrent}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {showCurrent ? (
                <EyeOffIcon className="size-4" aria-hidden="true" />
              ) : (
                <EyeIcon className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.currentPassword ? (
            <p className="text-xs font-medium text-destructive" role="alert">
              {errors.currentPassword.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="new-password">New password</Label>
          <div className="relative">
            <Input
              id="new-password"
              type={showNew ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Enter new password"
              className="h-12 pr-11 text-base"
              aria-invalid={Boolean(errors.newPassword)}
              {...register("newPassword")}
            />
            <button
              type="button"
              onClick={() => setShowNew((prev) => !prev)}
              aria-label={showNew ? "Hide password" : "Show password"}
              aria-pressed={showNew}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {showNew ? (
                <EyeOffIcon className="size-4" aria-hidden="true" />
              ) : (
                <EyeIcon className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.newPassword ? (
            <p className="text-xs font-medium text-destructive" role="alert">
              {errors.newPassword.message}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">
              At least 6 characters with uppercase and lowercase letters.
            </p>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Signed in with Google? You may not have a password set.
        </p>
        <Button
          type="submit"
          size="lg"
          shape="pill"
          disabled={isSubmitting || !isDirty}
          className="h-11 px-8"
        >
          {isSubmitting ? (
            <>
              <Loader2Icon
                className="size-4 animate-spin"
                aria-hidden="true"
              />
              <span>Updating...</span>
            </>
          ) : (
            "Update password"
          )}
        </Button>
      </div>
    </form>
  )
}
