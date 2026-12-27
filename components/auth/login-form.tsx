"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { EyeIcon, EyeOffIcon, Loader2Icon } from "lucide-react"
import { useForm } from "react-hook-form"

import { GoogleIcon } from "@/components/shared/google-icon"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { authClient } from "@/lib/auth-client"
import { isSafeInternalPath } from "@/lib/format"
import { loginSchema, type LoginInput } from "@/lib/schemas/auth"

export function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const rawCallback = searchParams.get("callbackUrl")
  const [showPassword, setShowPassword] = React.useState(false)
  const [formError, setFormError] = React.useState<string | null>(null)
  const [googleLoading, setGoogleLoading] = React.useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  })

  async function onSubmit(values: LoginInput) {
    setFormError(null)

    const { data, error } = await authClient.signIn.email({
      email: values.email,
      password: values.password,
    })

    if (error) {
      setFormError(
        error.message || "Invalid email or password. Please try again."
      )
      return
    }

    const user = data?.user as { role?: string; isBlocked?: boolean } | undefined
    if (user?.isBlocked) {
      await authClient.signOut()
      setFormError(
        "Your account is currently restricted. Contact our salon concierge for assistance."
      )
      return
    }

    const fallback =
      user?.role === "admin" ? "/dashboard/admin" : "/dashboard"
    const destination = isSafeInternalPath(rawCallback) ? rawCallback : fallback

    router.push(destination)
    router.refresh()
  }

  async function handleGoogleLogin() {
    setFormError(null)
    setGoogleLoading(true)
    const callbackURL = isSafeInternalPath(rawCallback)
      ? rawCallback
      : "/dashboard"

    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL,
    })

    if (error) {
      setGoogleLoading(false)
      setFormError(
        error.message || "Could not start Google sign in. Please try again."
      )
    }
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-8">
      <div className="space-y-3">
        <h1 className="font-display text-4xl leading-[1.04] font-semibold tracking-[-0.02em] text-primary sm:text-[2.75rem]">
          Welcome back
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Sign in to manage appointments, check confirmations, and complete
          payments.
        </p>
      </div>

      {formError ? (
        <div
          role="alert"
          className="rounded-xl bg-status-cancelled-bg px-4 py-3 text-sm font-medium text-status-cancelled-fg"
        >
          {formError}
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
        noValidate
      >
        <div className="space-y-2">
          <Label htmlFor="login-email">Email</Label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="you@example.com"
            className="h-12 text-base"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="login-email-error"
              className="text-xs font-medium text-destructive"
              role="alert"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="login-password">Password</Label>
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="h-12 pr-12 text-base"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
              {...register("password")}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            >
              {showPassword ? (
                <EyeOffIcon className="size-4" aria-hidden="true" />
              ) : (
                <EyeIcon className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.password ? (
            <p
              id="login-password-error"
              className="text-xs font-medium text-destructive"
              role="alert"
            >
              {errors.password.message}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          size="lg"
          shape="pill"
          disabled={isSubmitting || googleLoading}
          className="h-13 w-full text-base"
        >
          {isSubmitting ? (
            <>
              <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
              <span>Signing in...</span>
            </>
          ) : (
            "Log in"
          )}
        </Button>
      </form>

      <div className="relative flex items-center gap-4">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground">or continue with</span>
        <Separator className="flex-1" />
      </div>

      <Button
        type="button"
        variant="outline"
        size="lg"
        shape="pill"
        disabled={isSubmitting || googleLoading}
        onClick={() => void handleGoogleLogin()}
        className="h-13 w-full text-base"
      >
        {googleLoading ? (
          <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <GoogleIcon className="size-4" />
        )}
        <span>Continue with Google</span>
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        New to Velour &amp; Comb?{" "}
        <Link
          href="/register"
          className="font-medium text-brand-accent-text underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  )
}
