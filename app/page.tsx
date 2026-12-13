import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <section className="container py-16 md:py-24">
      <div className="max-w-3xl space-y-6">
        <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-primary sm:text-5xl md:text-6xl">
          Tailored hair craft, clinical skin care, and unhurried salon rituals.
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Reserve treatments across six curated studio pillars with clear
          durations, transparent USD pricing, and effortless online scheduling.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            variant="default"
            size="lg"
            shape="pill"
            render={<Link href="/services" />}
            nativeButton={false}
          >
            <span>Explore Salon Services</span>
            <ArrowUpRightIcon className="size-4" aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            shape="pill"
            render={<Link href="/register" />}
            nativeButton={false}
          >
            Get started
          </Button>
        </div>
      </div>
    </section>
  )
}
