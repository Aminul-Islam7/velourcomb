import Link from "next/link"

import { SITE_INFO } from "@/lib/constants"

export interface LegalSection {
  title: string
  body: string[]
}

interface LegalPageProps {
  title: string
  summary: string
  lastUpdated: string
  sections: LegalSection[]
}

export function LegalPage({
  title,
  summary,
  lastUpdated,
  sections,
}: LegalPageProps) {
  return (
    <article className="container py-14 md:py-20">
      <div className="mx-auto max-w-3xl space-y-10">
        <header className="space-y-4 border-b border-border pb-8">
          <p className="text-xs font-medium text-muted-foreground tabular-nums">
            Last updated {lastUpdated}
          </p>
          <h1 className="font-display text-4xl leading-[0.98] font-semibold tracking-[-0.02em] text-primary sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {summary}
          </p>
        </header>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
                {section.title}
              </h2>
              <div className="space-y-3 text-sm leading-relaxed text-foreground/85 sm:text-base">
                {section.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground">
          <p>
            Questions? Contact{" "}
            <a
              href={SITE_INFO.contact.emailHref}
              className="font-medium text-brand-accent-text underline-offset-4 hover:underline"
            >
              {SITE_INFO.contact.email}
            </a>
          </p>
          <Link
            href="/services"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Browse treatments
          </Link>
        </footer>
      </div>
    </article>
  )
}
