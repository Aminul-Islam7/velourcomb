"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckIcon, EyeIcon, EyeOffIcon, Loader2Icon } from "lucide-react"
import { useForm, useWatch } from "react-hook-form"

import { GoogleIcon } from "@/components/shared/google-icon"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { authClient } from "@/lib/auth-client"
import { registerSchema, type RegisterInput } from "@/lib/schemas/auth"
import { cn } from "@/lib/utils"

export function RegisterForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = React.useState(false)
  const [formError, setFormError] = React.useState<string | null>(null)
  const [googleLoading, setGoogleLoading] = React.useState(false)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  const passwordValue = useWatch({ control, name: "password" }) || ""
  const passwordChecks = [
    { label: "At least 6 characters", met: passwordValue.length >= 6 },
    { label: "One uppercase letter", met: /[A-Z]/.test(passwordValue) },
    { label: "One lowercase letter", met: /[a-z]/.test(passwordValue) },
  ]

  async function onSubmit(values: RegisterInput) {
    setFormError(null)

    const { error } = await authClient.signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
    })

    if (error) {
      setFormError(
        error.message || "Could not create your account. Please try again."
      )
      return
    }

    router.push("/register/photo")
    router.refresh()
  }

  async function handleGoogleSignup() {
    setFormError(null)
    setGoogleLoading(true)

    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    })

    if (error) {
      setGoogleLoading(false)
      setFormError(
        error.message || "Could not start Google sign up. Please try again."
      )
    }
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-8">
      <div className="space-y-3">
        <h1 className="font-display text-4xl leading-[1.04] font-semibold tracking-[-0.02em] text-primary sm:text-[2.75rem]">
          Create your account
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Reserve treatments online, track salon confirmations, and manage your
          salon history in one place.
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
          <Label htmlFor="register-name">Full name</Label>
          <Input
            id="register-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className="h-12 text-base"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "register-name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p
              id="register-name-error"
              className="text-xs font-medium text-destructive"
              role="alert"
            >
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-email">Email</Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="you@example.com"
            className="h-12 text-base"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "register-email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="register-email-error"
              className="text-xs font-medium text-destructive"
              role="alert"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-password">Password</Label>
          <div className="relative">
            <Input
              id="register-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
              className="h-12 pr-12 text-base"
              aria-invalid={Boolean(errors.password)}
              aria-describedby="register-password-rules"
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
          <ul
            id="register-password-rules"
            className="grid gap-1 pt-1 text-xs text-muted-foreground"
          >
            {passwordChecks.map((rule) => (
              <li
                key={rule.label}
                className={cn(
                  "flex items-center gap-2 transition-colors",
                  rule.met && "text-status-confirmed-fg"
                )}
              >
                <CheckIcon
                  className={cn(
                    "size-3.5 shrink-0",
                    rule.met ? "opacity-100" : "opacity-30"
                  )}
                  aria-hidden="true"
                />
                <span>{rule.label}</span>
              </li>
            ))}
          </ul>
          {errors.password ? (
            <p className="text-xs font-medium text-destructive" role="alert">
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
              <span>Creating account...</span>
            </>
          ) : (
            "Create account"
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
        onClick={() => void handleGoogleSignup()}
        className="h-13 w-full text-base"
      >
        {googleLoading ? (
          <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <GoogleIcon className="size-4" />
        )}
        <span>Sign up with Google</span>
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-brand-accent-text underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  )
}
