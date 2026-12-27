import type { Metadata } from "next"

import { LegalPage } from "@/components/legal/legal-page"

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
}

const SECTIONS = [
  {
    title: "Cancelling Pending Requests",
    body: [
      "You may cancel any pending appointment request directly from your dashboard at no charge before our team confirms your booking. Your time slot is immediately released.",
    ],
  },
  {
    title: "Confirmed & Paid Appointments",
    body: [
      "If your appointment is already confirmed or paid and you need to reschedule or cancel, please contact our concierge team by phone or email as early as possible.",
      "Cancellations made at least 24 hours before a paid appointment are eligible for a full refund back to your original Stripe payment method. Refunds typically appear within 5 to 10 business days depending on your bank.",
    ],
  },
  {
    title: "Late Cancellations & Missed Visits",
    body: [
      "Because each time slot is reserved exclusively for you, cancellations inside 24 hours or missed appointments may be ineligible for a refund, except in genuine emergencies reviewed by our team.",
    ],
  },
  {
    title: "Salon-Initiated Cancellations",
    body: [
      "If Velour & Comb ever has to cancel a confirmed paid appointment due to an unexpected closure or stylist emergency, you will receive a full 100% refund or priority rebooking at your preference.",
    ],
  },
]

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      summary="Clear guidelines on cancelling pending requests, rescheduling confirmed visits, and Stripe refunds."
      lastUpdated="December 27, 2026"
      sections={SECTIONS}
    />
  )
}
