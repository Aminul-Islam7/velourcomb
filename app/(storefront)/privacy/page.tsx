import type { Metadata } from "next"

import { LegalPage } from "@/components/legal/legal-page"

export const metadata: Metadata = {
  title: "Privacy Policy",
}

const SECTIONS = [
  {
    title: "Information We Collect",
    body: [
      "When you create an account or request an appointment, we collect your name, email address, optional phone number, optional profile photo, and appointment history (selected service, date, time slot, and optional notes).",
      "If you sign in with Google, we receive your basic profile details from Google OAuth to authenticate your account.",
    ],
  },
  {
    title: "How We Use Your Information",
    body: [
      "We use your details solely to manage your bookings, confirm appointments, process Stripe Checkout receipts, and let you review your salon history in your dashboard.",
      "We never sell or rent your personal information to third-party advertisers.",
    ],
  },
  {
    title: "Payments & Third-Party Services",
    body: [
      "Online payments are handled directly by Stripe. Uploaded profile and service images are hosted via ImgBB. Authentication sessions and tokens are managed securely through Better Auth.",
    ],
  },
  {
    title: "Your Choices",
    body: [
      "You can update your name, phone number, and profile photo anytime from your account profile page. To request deletion of your account data, reach out to our concierge email below.",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary="How Velour & Comb collects, uses, and protects your account and booking information."
      lastUpdated="December 27, 2026"
      sections={SECTIONS}
    />
  )
}
