import Link from "next/link"
import {
  ArrowUpRightIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { BrandWordmark } from "@/components/brand/brand-wordmark"
import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
} from "@/components/brand/social-icons"
import { Button } from "@/components/ui/button"
import {
  AUTH_NAV_LINKS,
  PRIMARY_NAV_LINKS,
  SERVICE_CATEGORIES,
  SITE_INFO,
} from "@/lib/constants"

const SOCIAL_ICON_MAP = {
  Instagram: InstagramIcon,
  Pinterest: PinterestIcon,
  Facebook: FacebookIcon,
} as const

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border-subtle bg-surface-subtle text-foreground">
      <div className="container py-14 md:py-20">
        {/* Editorial Top Band */}
        <div className="flex flex-col justify-between gap-8 border-b border-border pb-12 lg:flex-row lg:items-end">
          <div className="max-w-lg space-y-4">
            <Link
              href="/"
              aria-label="Velour & Comb — Home"
              className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <BrandWordmark size="lg" />
            </Link>
            <p className="font-display text-2xl leading-snug font-medium text-primary sm:text-[28px]">
              {SITE_INFO.tagline}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {SITE_INFO.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="default"
              size="lg"
              shape="pill"
              render={<Link href="/services" />}
              nativeButton={false}
            >
              <span>Browse services</span>
              <ArrowUpRightIcon className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              shape="pill"
              render={<Link href="/register" />}
              nativeButton={false}
            >
              Book your visit
            </Button>
          </div>
        </div>

        {/* Navigation, Services, Address & Contact Grid */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Studio Address & Opening Hours */}
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-2.5">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-primary">
                <MapPinIcon
                  className="size-4 text-brand-accent-text"
                  aria-hidden="true"
                />
                <span>Flagship Studio</span>
              </h2>
              <address className="text-sm leading-relaxed text-muted-foreground not-italic">
                <span className="block text-foreground">
                  {SITE_INFO.address.street}
                </span>
                <span>{SITE_INFO.address.neighborhood}</span>
              </address>
            </div>

            <div className="space-y-2.5">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-primary">
                <ClockIcon
                  className="size-4 text-brand-accent-text"
                  aria-hidden="true"
                />
                <span>Opening Hours</span>
              </h2>
              <dl className="max-w-xs space-y-1.5 text-sm">
                {SITE_INFO.hours.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex items-center justify-between gap-4"
                  >
                    <dt className="text-muted-foreground">{entry.days}</dt>
                    <dd className="font-medium text-foreground tabular-nums">
                      {entry.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Important Navigation Links */}
          <div className="space-y-3.5 lg:col-span-2">
            <h2 className="text-sm font-semibold text-primary">Explore</h2>
            <ul className="space-y-2.5 text-sm">
              {[...PRIMARY_NAV_LINKS, ...AUTH_NAV_LINKS].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Six Service Pillars */}
          <div className="space-y-3.5 lg:col-span-3">
            <h2 className="text-sm font-semibold text-primary">
              Service Pillars
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services?category=${encodeURIComponent(category.slug)}`}
                    className="text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Salon Contact Information & Socials */}
          <div className="space-y-6 lg:col-span-3">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-primary">
                Concierge Desk
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_INFO.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-muted-foreground tabular-nums transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <PhoneIcon
                      className="size-4 shrink-0 text-brand-accent-text"
                      aria-hidden="true"
                    />
                    <span>{SITE_INFO.contact.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_INFO.contact.emailHref}
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <MailIcon
                      className="size-4 shrink-0 text-brand-accent-text"
                      aria-hidden="true"
                    />
                    <span>{SITE_INFO.contact.email}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-primary">Follow</h2>
              <div className="flex items-center gap-2.5">
                {SITE_INFO.socials.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.name]
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Velour & Comb on ${social.name} (${social.handle})`}
                      className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-brand-accent hover:text-brand-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <Icon className="size-4" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Brand Emblem */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <BrandMark className="size-6 rounded-md" />
            <span>
              &copy; {currentYear} {SITE_INFO.name}. All rights reserved.
            </span>
          </div>
          <p className="text-muted-foreground">
            Appointments &amp; treatment curation by {SITE_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
