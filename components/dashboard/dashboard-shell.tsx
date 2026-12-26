"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  CalendarIcon,
  CreditCardIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MenuIcon,
  ScissorsIcon,
  StoreIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react"

import { BrandWordmark } from "@/components/brand/brand-wordmark"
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
import type { HeaderUser } from "@/lib/types/auth"
import { cn } from "@/lib/utils"

interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  exact?: boolean
}

const CUSTOMER_NAV: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboardIcon, exact: true },
  { label: "My Appointments", href: "/dashboard/appointments", icon: CalendarIcon },
  { label: "Payments", href: "/dashboard/transactions", icon: CreditCardIcon },
  { label: "My Profile", href: "/dashboard/profile", icon: UserIcon },
]

const ADMIN_NAV: NavItem[] = [
  { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboardIcon, exact: true },
  { label: "Services", href: "/dashboard/admin/services", icon: ScissorsIcon },
  { label: "Appointments", href: "/dashboard/admin/appointments", icon: CalendarIcon },
  { label: "Users", href: "/dashboard/admin/users", icon: UsersIcon },
  { label: "Transactions", href: "/dashboard/admin/transactions", icon: CreditCardIcon },
  { label: "My Profile", href: "/dashboard/profile", icon: UserIcon },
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
  const [mobileOpen, setMobileOpen] = React.useState(false)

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
                  ? "bg-card text-primary shadow-ambient"
                  : "text-muted-foreground hover:bg-card/60 hover:text-primary"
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
            {user.role === "admin" ? "Studio Admin" : "Customer Portal"}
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
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border-subtle bg-background/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Open dashboard menu"
                    />
                  }
                >
                  <MenuIcon className="size-5" aria-hidden="true" />
                </SheetTrigger>
                <SheetContent side="left" className="flex flex-col bg-sidebar p-5">
                  <SheetHeader className="mb-6 p-0 text-left">
                    <SheetTitle>
                      <BrandWordmark size="sm" />
                    </SheetTitle>
                    <SheetDescription>
                      {user.role === "admin"
                        ? "Studio administration"
                        : "Your appointments and profile"}
                    </SheetDescription>
                  </SheetHeader>
                  {renderNavLinks(() => setMobileOpen(false))}
                  <div className="mt-auto space-y-2 pt-6">
                    <Separator className="bg-sidebar-border" />
                    <Link
                      href="/services"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-card/60 hover:text-primary"
                    >
                      <StoreIcon className="size-4" aria-hidden="true" />
                      <span>Browse storefront</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false)
                        void handleLogout()
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10"
                    >
                      <LogOutIcon className="size-4" aria-hidden="true" />
                      <span>Log out</span>
                    </button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            <Link href="/" className="lg:hidden">
              <BrandWordmark size="sm" />
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <UserMenu user={user} onLogout={() => void handleLogout()} />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  )
}
