import type { Metadata } from "next"
import localFont from "next/font/local"

import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import "./globals.css"

const cormorantGaramond = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
})

const plusJakartaSans = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
})

const geistMono = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Velour & Comb — Salon & Wellness Appointment Studio",
    template: "%s | Velour & Comb",
  },
  description:
    "Explore precision hair craft, clinical skincare, nail artistry, occasion makeup, grooming, and spa rituals at Velour & Comb. Request appointments online.",
  applicationName: "Velour & Comb",
  keywords: [
    "Velour & Comb",
    "salon appointment booking",
    "hair studio",
    "skincare facials",
    "spa rituals",
  ],
  openGraph: {
    title: "Velour & Comb — Salon & Wellness Appointment Studio",
    description:
      "Tailored hair craft, clinical skincare, and unhurried body rituals — booked online on your schedule.",
    type: "website",
    siteName: "Velour & Comb",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        cormorantGaramond.variable,
        plusJakartaSans.variable,
        geistMono.variable
      )}
    >
      <body className="min-h-svh font-sans">
        <ThemeProvider>
          <TooltipProvider>
            <div className="flex min-h-svh flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
            <Toaster position="bottom-right" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
