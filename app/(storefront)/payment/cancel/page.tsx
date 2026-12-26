import * as React from "react"
import type { Metadata } from "next"

import { PaymentCancelContent } from "@/components/payments/payment-cancel-content"

export const metadata: Metadata = {
  title: "Payment Cancelled",
}

export default function PaymentCancelPage() {
  return (
    <section className="container flex min-h-[70svh] items-center justify-center py-20">
      <React.Suspense fallback={null}>
        <PaymentCancelContent />
      </React.Suspense>
    </section>
  )
}
