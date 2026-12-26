import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { BrandWordmark } from "@/components/brand/brand-wordmark"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Button } from "@/components/ui/button"

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="sticky top-0 z-30 border-b border-border-subtle bg-background/90 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Button
            variant="ghost"
            size="sm"
            render={<Link href="/" />}
            nativeButton={false}
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to studio</span>
          </Button>
          <Link
            href="/"
            aria-label="Velour & Comb — Home"
            className="rounded-lg px-2 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <BrandWordmark size="md" />
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  )
}
