"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { BrandWordmark } from "@/components/brand/brand-wordmark"
import { MobileNavSheet } from "@/components/layout/mobile-nav-sheet"
import { SearchDialog } from "@/components/layout/search-dialog"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { UserMenu } from "@/components/layout/user-menu"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { AUTH_NAV_LINKS, PRIMARY_NAV_LINKS } from "@/lib/constants"
import type { HeaderUser, UserRole } from "@/lib/types/auth"
import { cn } from "@/lib/utils"

interface SiteHeaderProps {
  initialUser?: HeaderUser | null
}

function ActiveNavFlourish() {
  return (
    <svg
      viewBox="0 0 64 10"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-0.5 left-1/2 h-[7px] w-[calc(100%+6px)] -translate-x-1/2 text-brand-accent"
    >
      <path
        d="M2 7.5C16 2 48 1.5 62 6.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SiteHeader({ initialUser = null }: SiteHeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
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
        {/* Left Navigation (Desktop only) */}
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
                  "relative rounded-md py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-none",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {item.label}
                {active ? <ActiveNavFlourish /> : null}
              </Link>
            )
          })}
        </nav>

        {/* Brand Wordmark (Left on mobile, centered on desktop) */}
        <Link
          href="/"
          aria-label="Velour & Comb — Home"
          className="rounded-lg py-1 transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-none md:justify-self-center md:px-2"
        >
          <BrandWordmark size="md" />
        </Link>

        {/* Right Utilities, Auth Actions & Mobile Drawer Trigger */}
        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <SearchDialog />
          <ThemeToggle />

          {user ? (
            <UserMenu
              user={user}
              onLogout={() => void handleLogout()}
              className="ml-0.5 hidden md:inline-flex"
            />
          ) : (
            <div className="hidden items-center pl-1 md:flex">
              <Button
                variant="outline"
                size="sm"
                shape="pill"
                className="bg-card px-4"
                render={
                  <Link
                    href={
                      pathname === "/login"
                        ? "/register"
                        : AUTH_NAV_LINKS[0].href
                    }
                  />
                }
                nativeButton={false}
              >
                {pathname === "/login"
                  ? "Create account"
                  : AUTH_NAV_LINKS[0].label}
              </Button>
            </div>
          )}

          <MobileNavSheet
            user={user}
            onLogout={() => void handleLogout()}
            triggerClassName="md:hidden"
          />
        </div>
      </div>
    </header>
  )
}
