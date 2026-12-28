import type { Metadata } from "next"
import localFont from "next/font/local"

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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://velourcomb.vercel.app"
  ),
  title: {
    default: "Velour & Comb — Salon & Wellness Booking",
    template: "%s | Velour & Comb",
  },
  description:
    "Explore precision hair craft, clinical skincare, nail artistry, occasion makeup, grooming, and spa rituals at Velour & Comb. Request appointments online.",
  applicationName: "Velour & Comb",
  keywords: [
    "Velour & Comb",
    "salon appointment booking",
    "hair salon",
    "skincare facials",
    "spa rituals",
  ],
  openGraph: {
    title: "Velour & Comb — Salon & Wellness Booking",
    description:
      "Tailored hair craft, clinical skincare, and unhurried body rituals — booked online on your schedule.",
    type: "website",
    siteName: "Velour & Comb",
    images: [
      {
        url: "/images/og-image.jpg?v=2",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Velour & Comb — Salon & Wellness Booking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Velour & Comb — Salon & Wellness Booking",
    description:
      "Tailored hair craft, clinical skincare, and unhurried body rituals — booked online on your schedule.",
    images: ["/images/og-image.jpg?v=2"],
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
      data-scroll-behavior="smooth"
      className={cn(
        cormorantGaramond.variable,
        plusJakartaSans.variable,
        geistMono.variable
      )}
    >
      <body className="min-h-svh font-sans">
        <ThemeProvider>
          <TooltipProvider>
            {children}
            <Toaster position="bottom-right" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
