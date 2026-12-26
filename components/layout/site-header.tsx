"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { MenuIcon } from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { BrandWordmark } from "@/components/brand/brand-wordmark"
import { SearchDialog } from "@/components/layout/search-dialog"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { UserMenu } from "@/components/layout/user-menu"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { authClient } from "@/lib/auth-client"
import {
  AUTH_NAV_LINKS,
  PRIMARY_NAV_LINKS,
  SERVICE_CATEGORIES,
} from "@/lib/constants"
import type { HeaderUser, UserRole } from "@/lib/types/auth"
import { cn } from "@/lib/utils"

interface SiteHeaderProps {
  initialUser?: HeaderUser | null
}

export function SiteHeader({ initialUser = null }: SiteHeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const { data: session, isPending } = authClient.useSession()

  const user = React.useMemo<HeaderUser | null>(() => {
    if (session?.user) {
      const roleValue = (session.user as { role?: string }).role
      const role: UserRole = roleValue === "admin" ? "admin" : "customer"
      return {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image ?? null,
        role,
      }
    }
    if (isPending) {
      return initialUser
    }
    return null
  }, [initialUser, isPending, session])

  const dashboardHref =
    user?.role === "admin" ? "/dashboard/admin" : "/dashboard"

  async function handleLogout() {
    await authClient.signOut()
    router.push("/")
    router.refresh()
  }

  function isActiveRoute(href: string) {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between gap-2 md:grid md:h-[72px] md:grid-cols-[1fr_auto_1fr] md:gap-4">
        {/* Left Navigation (Desktop) & Drawer Trigger (Mobile) */}
        <div className="flex items-center">
          <div className="md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Open navigation menu"
                  />
                }
              >
                <MenuIcon className="size-5" aria-hidden="true" />
              </SheetTrigger>

              <SheetContent side="left" className="flex flex-col p-0">
                <SheetHeader className="border-b border-border-subtle px-6 py-5 text-left">
                  <SheetTitle className="flex items-center gap-3">
                    <BrandMark className="size-7" />
                    <BrandWordmark size="sm" />
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Primary navigation and salon treatment pillars
                  </SheetDescription>
                </SheetHeader>

                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-6"
                >
                  <div className="flex flex-col gap-1">
                    {PRIMARY_NAV_LINKS.map((item) => {
                      const active = isActiveRoute(item.href)
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                            active
                              ? "bg-surface-subtle text-primary"
                              : "text-muted-foreground hover:bg-surface-subtle/60 hover:text-foreground"
                          )}
                        >
                          <span>{item.label}</span>
                          {active && (
                            <span
                              className="size-1.5 rounded-full bg-brand-accent"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      )
                    })}
                    {user && (
                      <Link
                        href={dashboardHref}
                        onClick={() => setMobileOpen(false)}
                        aria-current={
                          isActiveRoute("/dashboard") ? "page" : undefined
                        }
                        className={cn(
                          "flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                          isActiveRoute("/dashboard")
                            ? "bg-surface-subtle text-primary"
                            : "text-muted-foreground hover:bg-surface-subtle/60 hover:text-foreground"
                        )}
                      >
                        <span>Dashboard</span>
                      </Link>
                    )}
                  </div>

                  <Separator className="bg-border-subtle" />

                  <div className="space-y-2.5">
                    <p className="px-3 text-xs font-medium text-muted-foreground">
                      Service pillars
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {SERVICE_CATEGORIES.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/services?category=${encodeURIComponent(category.slug)}`}
                          onClick={() => setMobileOpen(false)}
                          className="rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface-subtle"
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </nav>

                <div className="mt-auto border-t border-border-subtle p-6">
                  {user ? (
                    <div className="flex flex-col gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-primary">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="destructive"
                        className="w-full"
                        onClick={() => {
                          setMobileOpen(false)
                          void handleLogout()
                        }}
                      >
                        Log out
                      </Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      <Button
                        variant="outline"
                        render={<Link href="/login" />}
                        nativeButton={false}
                        onClick={() => setMobileOpen(false)}
                      >
                        Log in
                      </Button>
                      <Button
                        variant="default"
                        shape="pill"
                        render={<Link href="/register" />}
                        nativeButton={false}
                        onClick={() => setMobileOpen(false)}
                      >
                        Get started
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            {PRIMARY_NAV_LINKS.map((item) => {
              const active = isActiveRoute(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                    active
                      ? "text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-brand-accent"
                      : "text-muted-foreground hover:text-primary"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
            {user && (
              <Link
                href={dashboardHref}
                aria-current={isActiveRoute("/dashboard") ? "page" : undefined}
                className={cn(
                  "relative py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                  isActiveRoute("/dashboard")
                    ? "text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-brand-accent"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                Dashboard
              </Link>
            )}
          </nav>
        </div>

        {/* Center Brand Wordmark */}
        <Link
          href="/"
          aria-label="Velour & Comb — Home"
          className="justify-self-center rounded-lg px-2 py-1 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <BrandWordmark size="md" />
        </Link>

        {/* Right Utilities & Auth Actions */}
        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <SearchDialog />
          <ThemeToggle />

          {user ? (
            <UserMenu
              user={user}
              onLogout={() => void handleLogout()}
              className="ml-0.5"
            />
          ) : (
            <div className="hidden items-center gap-1.5 pl-1 md:flex">
              <Button
                variant="ghost"
                size="sm"
                render={<Link href={AUTH_NAV_LINKS[0].href} />}
                nativeButton={false}
              >
                {AUTH_NAV_LINKS[0].label}
              </Button>
              <Button
                variant="default"
                size="sm"
                shape="pill"
                className="px-4"
                render={<Link href={AUTH_NAV_LINKS[1].href} />}
                nativeButton={false}
              >
                {AUTH_NAV_LINKS[1].label}
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
