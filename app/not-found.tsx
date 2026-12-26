import Link from "next/link"

import { BrandWordmark } from "@/components/brand/brand-wordmark"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-background px-6 py-24 text-center">
      <Link href="/" className="mb-10">
        <BrandWordmark size="md" />
      </Link>
      <p className="font-display text-[clamp(6rem,18vw,13rem)] leading-none font-semibold tracking-[-0.04em] text-primary tabular-nums">
        404
      </p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-primary sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
        The page you requested has moved or no longer exists. Explore our
        treatment menu or return to the studio home page.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Button
          size="lg"
          shape="pill"
          className="h-13 px-8 text-base"
          render={<Link href="/" />}
          nativeButton={false}
        >
          Back home
        </Button>
        <Button
          variant="outline"
          size="lg"
          shape="pill"
          className="h-13 px-8 text-base"
          render={<Link href="/services" />}
          nativeButton={false}
        >
          Browse services
        </Button>
      </div>
    </div>
  )
}
