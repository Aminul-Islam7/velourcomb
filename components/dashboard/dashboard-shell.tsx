"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  CalendarIcon,
  CreditCardIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  ScissorsIcon,
  StoreIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react"

import { BrandWordmark } from "@/components/brand/brand-wordmark"
import { MobileNavSheet } from "@/components/layout/mobile-nav-sheet"
import { SearchDialog } from "@/components/layout/search-dialog"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { UserMenu } from "@/components/layout/user-menu"
import { Separator } from "@/components/ui/separator"
import { authClient } from "@/lib/auth-client"
import type { HeaderUser } from "@/lib/types/auth"
import { cn } from "@/lib/utils"

interface NavItem {
  label: string
  mobileLabel: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  exact?: boolean
}

const CUSTOMER_NAV: NavItem[] = [
  {
    label: "Overview",
    mobileLabel: "Overview",
    href: "/dashboard",
    icon: LayoutDashboardIcon,
    exact: true,
  },
  {
    label: "My Appointments",
    mobileLabel: "Bookings",
    href: "/dashboard/appointments",
    icon: CalendarIcon,
  },
  {
    label: "Payments",
    mobileLabel: "Payments",
    href: "/dashboard/transactions",
    icon: CreditCardIcon,
  },
  {
    label: "My Profile",
    mobileLabel: "Profile",
    href: "/dashboard/profile",
    icon: UserIcon,
  },
]

const ADMIN_NAV: NavItem[] = [
  {
    label: "Overview",
    mobileLabel: "Overview",
    href: "/dashboard/admin",
    icon: LayoutDashboardIcon,
    exact: true,
  },
  {
    label: "Services",
    mobileLabel: "Services",
    href: "/dashboard/admin/services",
    icon: ScissorsIcon,
  },
  {
    label: "Appointments",
    mobileLabel: "Bookings",
    href: "/dashboard/admin/appointments",
    icon: CalendarIcon,
  },
  {
    label: "Users",
    mobileLabel: "Users",
    href: "/dashboard/admin/users",
    icon: UsersIcon,
  },
  {
    label: "Transactions",
    mobileLabel: "Payments",
    href: "/dashboard/admin/transactions",
    icon: CreditCardIcon,
  },
  {
    label: "My Profile",
    mobileLabel: "Profile",
    href: "/dashboard/profile",
    icon: UserIcon,
  },
]

export function DashboardShell({
  user,
  children,
}: {
  user: HeaderUser
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()

  const navItems = user.role === "admin" ? ADMIN_NAV : CUSTOMER_NAV

  function isActive(item: NavItem) {
    if (item.exact) return pathname === item.href
    return pathname === item.href || pathname.startsWith(`${item.href}/`)
  }

  async function handleLogout() {
    await authClient.signOut()
    router.push("/")
    router.refresh()
  }

  function renderNavLinks(onNavigate?: () => void) {
    return (
      <nav aria-label="Dashboard navigation" className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item)
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                active
                  ? "bg-card text-primary shadow-ambient dark:bg-foreground/10"
                  : "text-muted-foreground hover:bg-card/60 hover:text-primary dark:hover:bg-foreground/5"
              )}
            >
              <Icon
                className={cn(
                  "size-4 shrink-0",
                  active ? "text-brand-accent-text" : "text-muted-foreground"
                )}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    )
  }

  return (
    <div className="flex min-h-svh bg-background">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col bg-sidebar px-4 py-6 lg:flex">
        <div className="mb-8 px-2">
          <Link
            href="/"
            aria-label="Velour & Comb — Home"
            className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <BrandWordmark size="sm" />
          </Link>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {user.role === "admin" ? "Salon Admin" : "Customer Portal"}
          </p>
        </div>

        {renderNavLinks()}

        <div className="mt-auto space-y-2 pt-6">
          <Separator className="bg-sidebar-border" />
          <Link
            href="/services"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-card/60 hover:text-primary"
          >
            <StoreIcon className="size-4 shrink-0" aria-hidden="true" />
            <span>Browse storefront</span>
          </Link>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
          >
            <LogOutIcon className="size-4 shrink-0" aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-border-subtle bg-background/90 px-4 backdrop-blur-md sm:px-6 lg:justify-end lg:px-8">
          <Link
            href="/"
            aria-label="Velour & Comb — Home"
            className="rounded-lg py-1 transition-opacity hover:opacity-85 lg:hidden"
          >
            <BrandWordmark size="md" />
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <SearchDialog />
            <ThemeToggle />
            <UserMenu
              user={user}
              onLogout={() => void handleLogout()}
              className="hidden lg:inline-flex"
            />
            <MobileNavSheet
              user={user}
              onLogout={() => void handleLogout()}
              triggerClassName="lg:hidden"
            />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-24 sm:px-6 lg:px-8 lg:py-10">
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <nav
          aria-label="Dashboard quick navigation"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto flex h-16 max-w-lg items-center justify-around px-1">
            {(user.role === "admin" ? navItems.slice(0, 5) : navItems).map(
              (item) => {
                const Icon = item.icon
                const active = isActive(item)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition-colors",
                      active
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-[18px] shrink-0",
                        active
                          ? "text-brand-accent"
                          : "text-muted-foreground"
                      )}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.mobileLabel}</span>
                  </Link>
                )
              }
            )}
          </div>
        </nav>
      </div>
    </div>
  )
}
