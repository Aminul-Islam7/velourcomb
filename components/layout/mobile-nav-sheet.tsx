"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  CalendarIcon,
  HomeIcon,
  LayoutDashboardIcon,
  LayoutGridIcon,
  MenuIcon,
  ReceiptIcon,
  ScissorsIcon,
  UsersIcon,
} from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { BrandWordmark } from "@/components/brand/brand-wordmark"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
import { PRIMARY_NAV_LINKS, SERVICE_CATEGORIES } from "@/lib/constants"
import { getInitials } from "@/lib/format"
import type { HeaderUser } from "@/lib/types/auth"
import { cn } from "@/lib/utils"

interface MobileNavSheetProps {
  user: HeaderUser | null
  onLogout: () => void
  triggerClassName?: string
}

export function MobileNavSheet({
  user,
  onLogout,
  triggerClassName,
}: MobileNavSheetProps) {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  const dashboardHref =
    user?.role === "admin" ? "/dashboard/admin" : "/dashboard"

  function isActiveRoute(href: string) {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <div className={triggerClassName}>
      <Sheet open={open} onOpenChange={setOpen}>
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

        <SheetContent side="right" className="flex flex-col p-0">
          <SheetHeader className="border-b border-border-subtle px-6 py-5 text-left">
            <SheetTitle className="flex items-center gap-3">
              <BrandMark className="size-7" />
              <BrandWordmark size="sm" />
            </SheetTitle>
            <SheetDescription className="sr-only">
              Primary navigation and salon categories
            </SheetDescription>
          </SheetHeader>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-6"
          >
            <div className="flex flex-col gap-1">
              {PRIMARY_NAV_LINKS.map((item) => {
                const active = isActiveRoute(item.href)
                const Icon = item.href === "/" ? HomeIcon : LayoutGridIcon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                      active
                        ? "bg-surface-subtle text-primary"
                        : "text-muted-foreground hover:bg-surface-subtle/60 hover:text-foreground"
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-4 shrink-0",
                        active ? "text-brand-accent" : "text-muted-foreground"
                      )}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>

            <Separator className="bg-border-subtle" />

            <div className="space-y-2.5">
              <p className="px-3 text-xs font-medium text-muted-foreground">
                Categories
              </p>
              <div className="flex flex-col gap-0.5">
                {SERVICE_CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/services?category=${encodeURIComponent(category.slug)}`}
                    onClick={() => setOpen(false)}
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
                <Link
                  href="/dashboard/profile"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-surface-subtle"
                >
                  <Avatar className="size-9 shrink-0">
                    {user.image ? (
                      <AvatarImage src={user.image} alt={user.name} />
                    ) : null}
                    <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-primary">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </Link>

                <div className="flex flex-col gap-0.5 border-y border-border-subtle py-2">
                  <Link
                    href={dashboardHref}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                      pathname === dashboardHref
                        ? "bg-surface-subtle font-medium text-primary"
                        : "text-foreground hover:bg-surface-subtle"
                    )}
                  >
                    <LayoutDashboardIcon
                      className={cn(
                        "size-4",
                        pathname === dashboardHref
                          ? "text-brand-accent"
                          : "text-muted-foreground"
                      )}
                      aria-hidden="true"
                    />
                    <span>
                      {user.role === "admin" ? "Overview" : "Dashboard"}
                    </span>
                  </Link>
                  {user.role === "admin" ? (
                    <>
                      <Link
                        href="/dashboard/admin/services"
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                          pathname === "/dashboard/admin/services"
                            ? "bg-surface-subtle font-medium text-primary"
                            : "text-foreground hover:bg-surface-subtle"
                        )}
                      >
                        <ScissorsIcon
                          className={cn(
                            "size-4",
                            pathname === "/dashboard/admin/services"
                              ? "text-brand-accent"
                              : "text-muted-foreground"
                          )}
                          aria-hidden="true"
                        />
                        <span>Services</span>
                      </Link>
                      <Link
                        href="/dashboard/admin/appointments"
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                          pathname === "/dashboard/admin/appointments"
                            ? "bg-surface-subtle font-medium text-primary"
                            : "text-foreground hover:bg-surface-subtle"
                        )}
                      >
                        <CalendarIcon
                          className={cn(
                            "size-4",
                            pathname === "/dashboard/admin/appointments"
                              ? "text-brand-accent"
                              : "text-muted-foreground"
                          )}
                          aria-hidden="true"
                        />
                        <span>Appointments</span>
                      </Link>
                      <Link
                        href="/dashboard/admin/users"
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                          pathname === "/dashboard/admin/users"
                            ? "bg-surface-subtle font-medium text-primary"
                            : "text-foreground hover:bg-surface-subtle"
                        )}
                      >
                        <UsersIcon
                          className={cn(
                            "size-4",
                            pathname === "/dashboard/admin/users"
                              ? "text-brand-accent"
                              : "text-muted-foreground"
                          )}
                          aria-hidden="true"
                        />
                        <span>Users</span>
                      </Link>
                      <Link
                        href="/dashboard/admin/transactions"
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                          pathname === "/dashboard/admin/transactions"
                            ? "bg-surface-subtle font-medium text-primary"
                            : "text-foreground hover:bg-surface-subtle"
                        )}
                      >
                        <ReceiptIcon
                          className={cn(
                            "size-4",
                            pathname === "/dashboard/admin/transactions"
                              ? "text-brand-accent"
                              : "text-muted-foreground"
                          )}
                          aria-hidden="true"
                        />
                        <span>Transactions</span>
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/dashboard/appointments"
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                          pathname === "/dashboard/appointments"
                            ? "bg-surface-subtle font-medium text-primary"
                            : "text-foreground hover:bg-surface-subtle"
                        )}
                      >
                        <CalendarIcon
                          className={cn(
                            "size-4",
                            pathname === "/dashboard/appointments"
                              ? "text-brand-accent"
                              : "text-muted-foreground"
                          )}
                          aria-hidden="true"
                        />
                        <span>Appointments</span>
                      </Link>
                      <Link
                        href="/dashboard/transactions"
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                          pathname === "/dashboard/transactions"
                            ? "bg-surface-subtle font-medium text-primary"
                            : "text-foreground hover:bg-surface-subtle"
                        )}
                      >
                        <ReceiptIcon
                          className={cn(
                            "size-4",
                            pathname === "/dashboard/transactions"
                              ? "text-brand-accent"
                              : "text-muted-foreground"
                          )}
                          aria-hidden="true"
                        />
                        <span>Transactions</span>
                      </Link>
                    </>
                  )}
                </div>

                <Button
                  type="button"
                  variant="destructive"
                  shape="pill"
                  className="w-full"
                  onClick={() => {
                    setOpen(false)
                    onLogout()
                  }}
                >
                  Log out
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                <Button
                  variant="default"
                  shape="pill"
                  className="w-full"
                  render={<Link href="/login" />}
                  nativeButton={false}
                  onClick={() => setOpen(false)}
                >
                  Log in
                </Button>
                <Button
                  variant="outline"
                  shape="pill"
                  className="w-full"
                  render={<Link href="/register" />}
                  nativeButton={false}
                  onClick={() => setOpen(false)}
                >
                  Create account
                </Button>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
