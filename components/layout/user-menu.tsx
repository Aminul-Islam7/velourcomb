"use client"

import * as React from "react"
import Link from "next/link"
import {
  ChevronDownIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  UserIcon,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { HeaderUser } from "@/lib/types/auth"
import { cn } from "@/lib/utils"

interface UserMenuProps {
  user: HeaderUser
  onLogout?: () => void
  className?: string
}

function getFirstName(fullName: string) {
  const first = fullName.trim().split(/\s+/)[0]
  return first || "Account"
}

function getInitials(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "VC"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function UserMenu({ user, onLogout, className }: UserMenuProps) {
  const firstName = getFirstName(user.name)
  const initials = getInitials(user.name)
  const dashboardHref =
    user.role === "admin" ? "/dashboard/admin" : "/dashboard"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "inline-flex h-9 max-w-[164px] items-center gap-2 rounded-full bg-surface-subtle py-1 pr-3 pl-1 text-sm font-medium text-foreground transition-colors outline-none hover:bg-velour-200/70 focus-visible:ring-3 focus-visible:ring-ring/30 dark:hover:bg-velour-800/80",
          className
        )}
        aria-label={`Account menu for ${user.name}`}
      >
        <Avatar size="sm" className="size-7 shrink-0">
          {user.image ? <AvatarImage src={user.image} alt={user.name} /> : null}
          <AvatarFallback className="bg-primary text-[11px] font-semibold text-primary-foreground">
            {initials}
          </AvatarFallback>
        </Avatar>
        <span className="max-w-[84px] truncate sm:max-w-[100px]">
          {firstName}
        </span>
        <ChevronDownIcon
          className="size-3.5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-0.5 px-2.5 py-2">
            <span className="truncate text-sm font-semibold text-foreground">
              {user.name}
            </span>
            <span className="truncate text-xs font-normal text-muted-foreground">
              {user.email}
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href={dashboardHref} />}>
            <LayoutDashboardIcon aria-hidden="true" />
            <span>Dashboard</span>
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/dashboard/profile" />}>
            <UserIcon aria-hidden="true" />
            <span>My Profile</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem variant="destructive" onClick={() => onLogout?.()}>
          <LogOutIcon aria-hidden="true" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
