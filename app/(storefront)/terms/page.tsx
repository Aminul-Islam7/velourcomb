import type { Metadata } from "next"

import { LegalPage } from "@/components/legal/legal-page"

export const metadata: Metadata = {
  title: "Terms & Conditions",
}

const SECTIONS = [
  {
    title: "Appointments & Availability",
    body: [
      "All appointments requested through Velour & Comb are initially marked as pending until confirmed by our team. Open time slots are displayed in real time based on service duration between 10:00 AM and 9:00 PM, Tuesday through Sunday.",
      "Please arrive 5 to 10 minutes before your scheduled appointment so your session begins on time.",
    ],
  },
  {
    title: "Pricing & Payments",
    body: [
      "All treatment prices are listed in USD and locked at the time you submit your booking request. Payments are requested only after your appointment has been confirmed and are processed securely through Stripe Checkout.",
      "We do not store full card details on our servers. Payment status updates automatically once Stripe verifies your transaction.",
    ],
  },
  {
    title: "Customer Accounts",
    body: [
      "You are responsible for keeping your account credentials secure and providing accurate contact details so we can reach you regarding appointment updates.",
      "Velour & Comb may restrict accounts that submit repeated abusive or fraudulent booking requests.",
    ],
  },
  {
    title: "Changes to These Terms",
    body: [
      "We may update these terms occasionally to reflect service or policy changes. Continued use of Velour & Comb after an update constitutes acceptance of the revised terms.",
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      summary="The straightforward terms that govern bookings, payments, and account use at Velour & Comb."
      lastUpdated="December 27, 2026"
      sections={SECTIONS}
    />
  )
}
