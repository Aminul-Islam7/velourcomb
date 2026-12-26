import { z } from "zod"

import { BOOKING_TIME_SLOTS } from "@/lib/constants"

export const bookingSchema = z.object({
  appointmentDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Select a valid appointment date."),
  timeSlot: z.enum(BOOKING_TIME_SLOTS, {
    error: "Choose an available time slot.",
  }),
  message: z
    .string()
    .trim()
    .max(400, "Keep your note under 400 characters."),
})

export type BookingInput = z.infer<typeof bookingSchema>
